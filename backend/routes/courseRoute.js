import { Router } from "express";
import { CreateOrderForCouse, GetAllCourses } from "../Controller/course.controller.js";

const router = Router()

router.route("/soucse").get(GetAllCourses)
router.route("/soucse/create-order").post(CreateOrderForCouse)

export default router