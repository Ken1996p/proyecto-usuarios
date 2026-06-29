const router = require("express").Router();
const controller = require("../controllers/taskController");

router.post("/", controller.crearTask);
router.get("/", controller.obtenerTasks);
router.put("/:id", controller.actualizarTask);
router.delete("/:id", controller.eliminarTask);

module.exports = router;