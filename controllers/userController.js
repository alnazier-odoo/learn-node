const User = require("../models/customerSchema");
var moment = require("moment");

const user_index_get = (req, res) => {
  // result  ==> array of objects
  User.find()
    .then((result) => {
      res.render("index", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });

  // res.sendFile("./views/home.html", { root: __dirname })
};

const user_view_get = (req, res) => {
  // result  ==> array of objects
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/view", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_edit_get = (req, res) => {
  // result  ==> array of objects
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/edit", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_search_post = (req, res) => {
  console.log("**********************************");
  const searchText = req.body.searchText.trim();
  User.find({ $or: [{ firstName: searchText }, { lastName: searchText }] })
    .then((result) => {
      console.log(result);
      console.log(req.body.searchText);
      res.render("user/search", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_delete = (req, res) => {
  // result  ==> array of objects
  User.deleteOne({ _id: req.params.id })
    .then((result) => {
      console.log(res.redirect("/"));
      console.log("Deleted Successfully");
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_put = (req, res) => {
  // result  ==> array of objects
  User.updateOne({ _id: req.params.id }, req.body)
    .then((result) => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
};

const user_add_get = (req, res) => {
  res.render("user/add");
};

const user_post = (req, res) => {
  User.create(req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.error(err);
    });
};
module.exports = {
  user_index_get,
  user_view_get,
  user_edit_get,
  user_search_post,
  user_delete,
  user_put,
  user_add_get,
  user_post,
};
