
"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminDashboard() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [totalHomestays, setTotalHomestays] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("jwt_token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

      const padded = base64.padEnd(
        base64.length + (4 - base64.length % 4) % 4,
        "="
      );

      const payload = JSON.parse(atob(padded));

      if (payload.role !== "admin") {
        window.location.href = "/";
        return;
      }

      setIsAdmin(true);

      fetch("http://localhost:5000/api/admin/stats", {
        headers: {
          Authorization: "Bearer " + token,
        },
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to fetch statistics");
          }
          return res.json();
        })
        .then((data) => {
          setTotalHomestays(data.totalHomestays);
          setTotalUsers(data.totalUsers);
        })
        .catch((error) => {
          console.error("Dashboard statistics error:", error);
        });

    } catch (error) {
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-green-50 px-6 py-12">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-3xl font-bold text-green-900">
            EcoHaven Admin Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            Manage your eco-friendly homestays and bookings.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            {/* Total Homestays */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Total Homestays</h2>

              <p className="text-3xl font-bold text-green-800 mt-3">
                {totalHomestays}
              </p>

              <a
                href="/destinations"
                className="text-green-700 mt-4 inline-block hover:underline"
              >
                View Homestays →
              </a>
            </div>

            {/* Bookings */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Bookings</h2>

              <p className="text-3xl font-bold text-green-800 mt-3">
                Inquiries
              </p>

              <p className="text-gray-500 mt-4">
                Booking management coming next.
              </p>
            </div>

            {/* Total Users */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-gray-500">Users</h2>

              <p className="text-3xl font-bold text-green-800 mt-3">
                {totalUsers}
              </p>

              <p className="text-gray-500 mt-4">
                Customer management coming next.
              </p>
            </div>

          </div>

          {/* Homestay Management */}
          <div className="bg-white rounded-xl shadow p-8 mt-10">
            <h2 className="text-xl font-bold text-green-900">
              Homestay Management
            </h2>

            <p className="text-gray-600 mt-3">
              Add, edit and delete homestays from the Destinations page.
            </p>

            <a
              href="/destinations"
              className="inline-block mt-5 bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-900"
            >
              Manage Homestays
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
