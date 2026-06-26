const Tree = require("../models/Tree");

// Trang chủ
exports.home = async (req, res) => {

    try {

        const trees = await Tree.find().sort({ _id: -1 });

        res.render("index", {
            trees
        });

    } catch (err) {

        console.log(err);

    }

};

// Thêm cây
exports.add = async (req, res) => {

    try {

        const { treename, description } = req.body;

        if (!treename || !description) {

            return res.send("Tree Name and Description are required");

        }

        let image = "";

        if (req.file) {

            image = req.file.filename;

        }

        await Tree.create({

            treename,

            description,

            image

        });

        res.redirect("/");

    } catch (err) {

        console.log(err);

    }

};

// Trang sửa
exports.editPage = async (req, res) => {

    try {

        const tree = await Tree.findById(req.params.id);

        res.render("edit", {
            tree
        });

    } catch (err) {

        console.log(err);

    }

};

// Cập nhật
exports.update = async (req, res) => {

    try {

        const { treename, description } = req.body;

        const data = {

            treename,

            description

        };

        if (req.file) {

            data.image = req.file.filename;

        }

        await Tree.findByIdAndUpdate(req.params.id, data);

        res.redirect("/");

    } catch (err) {

        console.log(err);

    }

};

// Xóa
exports.delete = async (req, res) => {

    try {

        await Tree.findByIdAndDelete(req.params.id);

        res.redirect("/");

    } catch (err) {

        console.log(err);

    }

};

// About
exports.about = (req, res) => {

    res.render("about");

};