import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaPhone, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import { useMemo } from "react";
import "./RSVP.css";


const links = [
  {
    text: "Venue",
    location:
      "https://www.google.com/maps/dir//Sri+Venkateswara+Swami+(Balaji)+Temple,+1145+Sullivan+Rd,+Aurora,+IL+60506/@42.2392662,-87.9737892,22356m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x880ee4e172aa6eb5:0x15dde6976f80ea28!2m2!1d-88.3465183!2d41.7916467?entry=ttu&g_ep=EgoyMDI2MDcyNy4wIKXMDSoASAFQAw%3D%3D",
  },
];

export default function Contact() {

    const snowflakes = useMemo(
    () =>
      Array.from({ length: 35 }).map((_, i) => ({
        left: (i * 17) % 100,
        delay: (i * 0.35) % 8,
        duration: 8 + ((i * 2) % 8),
        size: 3 + (i % 5),
      })),
    []
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attendance: "",
    guest_count: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const serviceID = process.env.REACT_APP_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
    const templateID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

    try {
      if (
        serviceID === "YOUR_SERVICE_ID" ||
        templateID === "YOUR_TEMPLATE_ID" ||
        publicKey === "YOUR_PUBLIC_KEY"
      ) {
        const subject = encodeURIComponent("Wedding RSVP");
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nAttending: ${formData.attendance}\nGuest Count: ${formData.guest_count}\n\nMessage:\n${formData.message}`
        );
        
      } else {
        // Keys here must match the {{ }} variables in the EmailJS template
        await emailjs.send(
          serviceID,
          templateID,
          {
            name: formData.name,
            email: formData.email,
            attendance: formData.attendance,
            guest_count: formData.guest_count,
            message: formData.message,
            time: new Date().toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "short",
            }),
          },
          publicKey
        );

        setStatus({
          type: "success",
          message: "Thank you! Your RSVP has been sent successfully.",
        });
        setFormData({ name: "", email: "", attendance: "", guest_count: "", message: "" });
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({
        type: "error",
        message: "Sorry, there was an error sending your RSVP. Please try again or email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 relative overflow-hidden bg-gray-950/40">
      <div className="wer-winter-bg" aria-hidden="true" />
      {/* Snow */}
      <div className="snow-container" aria-hidden="true">
        {snowflakes.map((snow, i) => (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${snow.left}%`,
              animationDelay: `${snow.delay}s`,
              animationDuration: `${snow.duration}s`,
              fontSize: `${snow.size * 5}px`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="wedding-font text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="text-white">RSVP</span>
          </h2>
          <div className="h-1 w-20 mx-auto mb-6 bg-rose-400"></div>
          <p className="text-rose-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Please let us know if you&apos;ll be joining us for our wedding celebration. We would be honored to
            share this day with you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              
             
            </div>

            <div className="space-y-4">
              <a
                href="tel:+15714748371"
                className="flex items-center gap-4 text-rose-50 hover:text-amber-200 transition-colors group"
              >
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-rose-400/20 transition-colors">
                  <FaPhone className="text-rose-300" />
                </div>
                <div>
                  <p className="text-sm text-rose-100">Groom Phone</p>
                  <p className="font-medium">+1 (571) 474-8371</p>
                </div>
              </a>

              <a
                href="tel:+16306972580"
                className="flex items-center gap-4 text-rose-50 hover:text-amber-200 transition-colors group"
              >
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-rose-400/20 transition-colors">
                  <FaPhone className="text-rose-300" />
                </div>
                <div>
                  <p className="text-sm text-rose-100">Bride Phone</p>
                  <p className="font-medium">+1 (630) 697-2580</p>
                </div>
              </a>

              <a
                href={links[0].location}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open location for ${links[0].text}`}
                className="flex items-center gap-4 text-rose-50 hover:text-amber-200 transition-colors group"
              >
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-rose-400/20 transition-colors">
                  <FaCalendarAlt className="text-rose-300" />
                </div>
                <div>
                  <p className="text-sm text-rose-100">Date</p>
                  <p className="font-medium">26th November 2023</p>
                </div>
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-rose-400/20 transition-colors">
                  <FaMapMarkerAlt className="text-rose-300" />
                </div>
                <div>
                  <p className="text-sm text-rose-100">Venue</p>
                  <p className="font-medium">SVS Balaji temple, Aurora</p>
                </div>
                
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-rose-100 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-rose-300/20 rounded-lg focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-300/20 text-white placeholder-gray-500 transition-all"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-rose-100 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-rose-300/20 rounded-lg focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-300/20 text-white placeholder-gray-500 transition-all"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="attendance" className="block text-sm font-medium text-rose-100 mb-2">
                Attending
              </label>
              <select
                id="attendance"
                name="attendance"
                value={formData.attendance}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-rose-300/20 rounded-lg focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-300/20 text-white transition-all"
              >
                <option value="" disabled>
                  Select an option
                </option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div>
              <label htmlFor="guest_count" className="block text-sm font-medium text-rose-100 mb-2">
                Guest Count
              </label>
              <select
                id="guest_count"
                name="guest_count"
                value={formData.guest_count}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-rose-300/20 rounded-lg focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-300/20 text-white transition-all"
              >
                <option value="" disabled>
                  Select number of guests
                </option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-rose-100 mb-2">
                A Note for Us
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 bg-gray-800/50 border border-rose-300/20 rounded-lg focus:outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-300/20 text-white placeholder-gray-500 transition-all resize-none"
                placeholder="Tell us how excited you are..."
              />
            </div>

            {status.message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-lg ${
                  status.type === "success"
                    ? "bg-green-500/20 border border-green-500/50 text-green-400"
                    : status.type === "error"
                    ? "bg-red-500/20 border border-red-500/50 text-red-400"
                    : "bg-blue-500/20 border border-blue-500/50 text-blue-400"
                }`}
              >
                {status.message}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-lg shadow-rose-500/30 hover:shadow-xl"
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? "Sending RSVP..." : "Send RSVP"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}