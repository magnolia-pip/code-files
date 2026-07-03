const express = require("express");
const path = require("path");
const pool = require("./config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require('cors');
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// ============================================
// AUTH MIDDLEWARE
// ============================================
const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No token provided' });
        }
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

// ============================================
// TEST ROUTES
// ============================================
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/test", (req, res) => {
    res.send("✅ Test route is working!");
});

app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "✅ Database connected!",
            time: result.rows[0].now
        });
    } catch (error) {
        res.status(500).json({
            message: "❌ Database connection failed",
            error: error.message
        });
    }
});

// ============================================
// AUTH ROUTES
// ============================================

app.post("/api/register", async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existing = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, full_name, email",
            [full_name, email, hashedPassword]
        );

        const user = result.rows[0];

        const token = jwt.sign(
            { user_id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(201).json({
            message: "Registration successful",
            token,
            user
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = result.rows[0];
        const isValid = await bcrypt.compare(password, user.password_hash);
        
        if (!isValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { user_id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/api/me", authenticate, async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, full_name, email, created_at FROM users WHERE id = $1",
            [req.user.user_id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ user: result.rows[0] });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// ============================================
// SCHOOLS, COURSES, UNITS
// ============================================
app.get("/api/schools", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM schools ORDER BY name");
        res.json({ schools: result.rows });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/api/schools/:schoolId/courses", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM courses WHERE school_id = $1 ORDER BY name",
            [req.params.schoolId]
        );
        res.json({ courses: result.rows });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/api/courses/:courseId/units", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM units WHERE course_id = $1 ORDER BY name",
            [req.params.courseId]
        );
        res.json({ units: result.rows });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// ============================================
// GROUPS
// ============================================
const MAX_GROUP_SIZE = 6;

app.post("/api/groups", authenticate, async (req, res) => {
    try {
        const { unit_id, name } = req.body;
        const user_id = req.user.user_id;

        if (!unit_id || !name) {
            return res.status(400).json({ message: "Unit ID and name required" });
        }

        const existing = await pool.query(
            "SELECT * FROM groups WHERE unit_id = $1 AND name = $2",
            [unit_id, name]
        );
        if (existing.rows.length > 0) {
            return res.status(400).json({ message: "Group already exists" });
        }

        const result = await pool.query(
            "INSERT INTO groups (unit_id, name, created_by) VALUES ($1, $2, $3) RETURNING *",
            [unit_id, name, user_id]
        );

        await pool.query(
            "INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)",
            [result.rows[0].id, user_id]
        );

        res.status(201).json({
            message: "Group created successfully",
            group: result.rows[0]
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

app.post("/api/groups/join", authenticate, async (req, res) => {
    try {
        const { group_id } = req.body;
        const user_id = req.user.user_id;

        const already = await pool.query(
            "SELECT * FROM group_members WHERE group_id = $1 AND user_id = $2",
            [group_id, user_id]
        );
        if (already.rows.length > 0) {
            return res.status(400).json({ message: "Already a member" });
        }

        const count = await pool.query(
            "SELECT COUNT(*) FROM group_members WHERE group_id = $1",
            [group_id]
        );
        if (parseInt(count.rows[0].count) >= MAX_GROUP_SIZE) {
            return res.status(400).json({ message: "Group is full (max 6 members)" });
        }

        await pool.query(
            "INSERT INTO group_members (group_id, user_id) VALUES ($1, $2)",
            [group_id, user_id]
        );

        res.json({ message: "Successfully joined the group" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/api/groups/unit/:unitId", authenticate, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT g.*, COUNT(gm.user_id) as member_count,
             u.full_name as created_by_name
             FROM groups g
             LEFT JOIN group_members gm ON g.id = gm.group_id
             LEFT JOIN users u ON g.created_by = u.id
             WHERE g.unit_id = $1
             GROUP BY g.id, u.full_name
             ORDER BY g.created_at DESC`,
            [req.params.unitId]
        );
        res.json({ groups: result.rows });
    } catch (error) {
        console.error("Error fetching groups:", error);
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/api/groups/:groupId/members", authenticate, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT u.id, u.full_name, u.email, gm.joined_at
             FROM group_members gm
             JOIN users u ON gm.user_id = u.id
             WHERE gm.group_id = $1
             ORDER BY gm.joined_at ASC`,
            [req.params.groupId]
        );
        res.json({ members: result.rows });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.get("/api/my-groups", authenticate, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT g.*, u.name as unit_name, 
             COUNT(gm2.user_id) as member_count
             FROM group_members gm
             JOIN groups g ON gm.group_id = g.id
             JOIN units u ON g.unit_id = u.id
             LEFT JOIN group_members gm2 ON g.id = gm2.group_id
             WHERE gm.user_id = $1
             GROUP BY g.id, u.name
             ORDER BY g.created_at DESC`,
            [req.user.user_id]
        );
        res.json({ groups: result.rows });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// ============================================
// RESOURCES
// ============================================
app.get("/api/resources/unit/:unitId", async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT r.*, u.full_name as uploaded_by_name
             FROM resources r
             JOIN users u ON r.uploaded_by = u.id
             WHERE r.unit_id = $1
             ORDER BY r.created_at DESC`,
            [req.params.unitId]
        );
        res.json({ resources: result.rows });
    } catch (error) {
        console.error("Error fetching resources:", error);
        res.status(500).json({ message: "Server error" });
    }
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`✅ Test: http://localhost:${PORT}/test`);
    console.log(`✅ DB Test: http://localhost:${PORT}/test-db`);
    console.log(`✅ Home: http://localhost:${PORT}/`);
});