import { useState, useEffect } from "react";
import CoursesList from "./components/CoursesList";
import BuyPopup from "./components/BuyPopup";
import { getCourseData, rzpPopuOn } from "./services/courseService";

function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [userDetails, setUserDetails] = useState({ name: "", phone: "" });
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [paying, setPaying] = useState(false);
  const [courses, setCourses] = useState(null);

  useEffect(() => {
    async function fetchCourses() {
      const result = await getCourseData();
      setCourses(result);
      setLoadingCourses(false);
    }
    fetchCourses();
  }, []);

  const handleBuy = (course) => {
    setSelectedCourse(course);
    setShowPopup(true);
  };

  const handlePay = async () => {
    if (!userDetails.name || !userDetails.phone) {
      alert("Please enter name and phone number!");
      return;
    }
    setPaying(true);
    await rzpPopuOn(selectedCourse.id, userDetails.name, userDetails.phone);
    setPaying(false);
    setShowPopup(false);
    setUserDetails({ name: "", phone: "" });
    setSelectedCourse(null);
  };

  return (
    <div className="relative min-h-screen bg-black">
      <div className={`flex flex-col items-center p-6 transition ${showPopup ? "blur-sm" : ""}`}>
        <h2 className="text-3xl font-bold text-orange-500 mb-6">Courses List</h2>
        <CoursesList
          courses={courses}
          loading={loadingCourses}
          onBuy={handleBuy}
        />
      </div>

      {showPopup && (
        <BuyPopup
          selectedCourse={selectedCourse}
          userDetails={userDetails}
          setUserDetails={setUserDetails}
          paying={paying}
          onCancel={() => setShowPopup(false)}
          onPay={handlePay}
        />
      )}
    </div>
  );
}

export default App;
