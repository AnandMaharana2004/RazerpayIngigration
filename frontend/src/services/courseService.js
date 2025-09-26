export async function getCourseData() {
    const data = await fetch("http://localhost:3000/soucse");
    const result = await data.json();
    // console.log("the incoming result is : ", result);
    return result.data;
}

export const rzpPopuOn = async (courseID, userName, userPhoneNumber) => {
    const response = await fetch("http://localhost:3000/soucse/create-order", {
        headers: {
            "Content-Type": "Application/json",
        },
        method: "POST",
        body: JSON.stringify({
            course_Id: courseID,
            user_name: userName,
            user_phoneNumber: userPhoneNumber,
        }),
    });
    const result = await response.json();
    // console.log(result);

    const rzp = new Razorpay({
        key: "rzp_test_RKUUKrwg9MkpKs",
        order_id: result.data.orderId,
        theme: {
            color: "#ff6900",
        },
    });
    rzp.open();
};
