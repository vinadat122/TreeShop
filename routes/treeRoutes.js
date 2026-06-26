const express = require("express");

const router = express.Router();

const multer = require("multer");

const controller = require("../controllers/treeController");

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads");

    },

    filename: function (req, file, cb) {

        cb(null, Date.now() + "-" + file.originalname);

    }

});

const upload = multer({

    storage: storage

});

// Trang chủ
router.get("/", controller.home);

// Thêm cây
router.post("/add", upload.single("image"), controller.add);

// Trang sửa
router.get("/edit/:id", controller.editPage);

// Cập nhật
router.post("/update/:id", upload.single("image"), controller.update);

// Xóa
router.get("/delete/:id", controller.delete);

// About
router.get("/about", controller.about);

module.exports = router;