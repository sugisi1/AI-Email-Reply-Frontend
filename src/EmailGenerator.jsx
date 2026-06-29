import { useState } from "react";
import axios from "axios";

export default function EmailGenerator() {
  const [email, setEmail] = useState("");
  const [tone, setTone] = useState("Professional");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateEmail = async () => {
    if (!email.trim()) {
      setError("Please enter an email.");
      return;
    }

    setLoading(true);
    setError("");
    setGeneratedEmail("");

    try {
      const response = await axios.post(
        "http://localhost:8080/gemini", 
        {
          text: email,
          tone: tone,
        }
      );

      setGeneratedEmail(response.data);
    } catch (err) {
      console.error(err);

      if (err.response) {
        setError(err.response.data || "Server Error");
      } else if (err.request) {
        setError("Unable to connect to server.");
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(generatedEmail);
    alert("Copied Successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-950 flex justify-center items-center p-6">

      <div className="w-full max-w-5xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

        <h1 className="text-4xl font-bold text-center text-white">
          ✉️ AI Email Generator
        </h1>

        <p className="text-center text-gray-300 mt-2">
          Generate professional email replies using AI
        </p>

        <div className="mt-8">

          <label className="text-white font-semibold">
            Original Email
          </label>

          <textarea
            rows="10"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Paste your email here..."
            className="mt-2 w-full rounded-xl p-4 bg-slate-800 text-white border border-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />

        </div>

        <div className="mt-6">

          <label className="text-white font-semibold">
            Tone
          </label>

          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full mt-2 rounded-xl p-3 bg-slate-800 text-white border border-slate-700"
          >
            <option>Professional</option>
            <option>Formal</option>
            <option>Friendly</option>
            <option>Casual</option>
            <option>Persuasive</option>
            <option>Apologetic</option>
            <option>Confident</option>
            <option>Respectful</option>
          </select>

        </div>

        <button
          onClick={generateEmail}
          disabled={loading}
          className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 transition duration-300 text-white py-4 rounded-xl text-lg font-semibold disabled:opacity-60"
        >
          {loading ? (
            <div className="flex justify-center items-center gap-3">

              <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>

              <span>Generating Email...</span>

            </div>
          ) : (
            "Generate Email"
          )}
        </button>

        {error && (
          <div className="mt-6 bg-red-500/20 border border-red-500 rounded-xl p-4 text-red-300">
            {error}
          </div>
        )}

        {generatedEmail && (

          <div className="mt-8">

            <div className="flex justify-between items-center">

              <h2 className="text-2xl font-bold text-white">
                Generated Email
              </h2>

              <button
                onClick={copyEmail}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
              >
                Copy
              </button>

            </div>

            <div className="mt-4 bg-slate-800 border border-slate-700 rounded-xl p-6 text-gray-200 whitespace-pre-wrap leading-8">
              {generatedEmail}
            </div>

          </div>

        )}

      </div>

    </div>
  );
}

