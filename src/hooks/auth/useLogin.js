import { useState } from "react";
import axios from "axios";
import { base_url } from "../../utils/constants";
import { useNavigate } from "react-router-dom";

const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async ({ email, password }) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(
        `${base_url}/auth/login`,
        { email, password },
        { withCredentials: true },
      );
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "An error occurred during login";
      setError(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};

export default useLogin;
