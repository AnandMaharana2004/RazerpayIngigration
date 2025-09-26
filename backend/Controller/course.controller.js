import { coursesList } from "../data/courseData.js";
import { asyncHandler } from "../util/AsyncHandler.js"
import { CreateOrder } from "../util/razorpay.js";
import { Response } from "../util/Response.js";

const GetAllCourses = asyncHandler((req, res) => {
    res.status(200).json(Response.success("All courses get successfully", 200, coursesList))
})

const CreateOrderForCouse = asyncHandler(async (req, res) => {
    // accept the couseID from body and fetch the couse fron data.
    const { course_Id, user_name, user_phoneNumber } = req.body
    if (!course_Id || !user_name || !user_phoneNumber) {
        return res.status(404).json(Response.error("All fields are require", 404, "Please provide course_id, user_name, user_phoneNumber"))
    }
    if (!course_Id) return res.status(404).json(Response.error("course id missing"))
    const oneCourse = coursesList.find(course => course.id === course_Id)
    const order = await CreateOrder(oneCourse.price, user_name, user_phoneNumber)
    return res.status(200).json(Response.success("Order created successfully", 200, { orderId: order.id }))
})

export {
    GetAllCourses,
    CreateOrderForCouse
}
