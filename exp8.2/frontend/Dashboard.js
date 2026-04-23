import { useEffect, useState } from "react";
import API from "./api";

function Dashboard() {
  const [data, setData] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/protected", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setData(res.data.message);
      } catch (err) {
        setData("Access denied");
      }
    };

    fetchData();
  }, []);

  return <h2>{data}</h2>;
}

export default Dashboard;