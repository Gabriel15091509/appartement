const router = require("express").Router();
const controller = require("../controllers/appartementController");

router.get("/",controller.getAll);

router.post("/",controller.create);

router.put("/:id",controller.update);

router.delete("/:id",controller.delete);

router.get("/stats/all",controller.stats);

module.exports = router;