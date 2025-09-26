import { useEffect } from "react";

function BuyPopup({ selectedCourse, userDetails, setUserDetails, paying, onCancel, onPay }) {
    useEffect(() => {
        const existRazoepayScript = document.getElementById("razoepayScript")
        console.log("the exist razorpay script is : ", existRazoepayScript)
        if (existRazoepayScript) return;
        const razoepayScript = document.createElement("script")
        razoepayScript.src = "https://checkout.razorpay.com/v1/checkout.js"
        razoepayScript.id = "razoepayScript"
        document.body.appendChild(razoepayScript)


    }, [])
    return (
        <div className="fixed inset-0 bg-[#00000080] flex items-center justify-center z-50">
            <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-xl w-96 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                    <img
                        src={selectedCourse?.image}
                        alt={selectedCourse?.title}
                        className="w-12 h-12 object-contain"
                    />
                    <h3 className="text-lg font-bold text-orange-400">
                        Buy {selectedCourse?.title} (₹{selectedCourse?.price})
                    </h3>
                </div>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={userDetails.name}
                    onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                    className="w-full border border-gray-600 bg-black text-white rounded-lg p-2 mb-3 placeholder-gray-400"
                />
                <input
                    type="text"
                    placeholder="Enter your phone number"
                    value={userDetails.phone}
                    onChange={(e) => setUserDetails({ ...userDetails, phone: e.target.value })}
                    className="w-full border border-gray-600 bg-black text-white rounded-lg p-2 mb-3 placeholder-gray-400"
                />

                <div className="flex justify-between">
                    <button
                        onClick={onCancel}
                        className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                        disabled={paying}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onPay}
                        disabled={paying}
                        className={`px-4 py-2 rounded-lg font-semibold transition ${paying
                            ? "bg-orange-400 text-black cursor-not-allowed"
                            : "bg-orange-500 text-black hover:bg-orange-600"
                            }`}
                    >
                        {paying ? (
                            <div className="flex items-center gap-2">
                                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                                Processing...
                            </div>
                        ) : (
                            "Pay"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default BuyPopup;
