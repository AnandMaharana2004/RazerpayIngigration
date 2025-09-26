import Razorpay from "razorpay";

const razorpayInstance = new Razorpay({
    key_id: "rzp_test_RKUUKrwg9MkpKs",
    key_secret: "Vbc4vMqgAYxIibtboMSMwj3T"
})

async function CreateOrder(amount, name, phoneNumber) {
    const order = await razorpayInstance.orders.create({
        amount: amount * 100,
        currency: "INR",
        customer_details: {
            name,
            contact: phoneNumber
        }
    })
    return order
}

export {
    CreateOrder
}