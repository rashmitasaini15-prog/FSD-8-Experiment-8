import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:3001/api/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setMessage(res.data.msg);
      } catch (err) {
        setMessage("Access Denied");
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>{message}</h2>
    </div>
  );
}

export default Dashboard;