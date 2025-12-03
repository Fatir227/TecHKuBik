import { useState } from "react";
import { Phone, Mail, Send } from "lucide-react";

interface ContactForm {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      // Show success message
      setSubmitted(true);
      
      // Reset form after successful submission
      setFormData({ name: "", email: "", mobile: "", message: "" });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(error.message || 'There was an error sending your message. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-event-light-bg to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">
            For Queries
            <br />
            <span className="text-event-accent-red">Contact Us</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-event-primary-blue hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-event-primary-blue text-white">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  Contact Details
                </h3>
              </div>

              <div className="space-y-6">
                {/* First contact: email then phone */}
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Dr. Balaji K. (Convener)
                  </p>
                  <p className="flex items-center gap-2 text-lg font-semibold text-gray-700">
                    <Mail className="h-4 w-4 text-event-primary-blue" />
                    <span>balaji.is@hkbk.edu.in</span>
                  </p>
                  <p className="flex items-center gap-2 text-lg font-semibold text-gray-700 mt-1">
                    <Phone className="h-4 w-4 text-event-primary-blue" />
                    <span>+91 9943397400</span>
                  </p>
                </div>

                {/* Second contact: email then phone */}
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    Prof. Dushyantha (Co-Convener)
                  </p>
                  <p className="flex items-center gap-2 text-lg font-semibold text-gray-700">
                    <Mail className="h-4 w-4 text-event-primary-blue" />
                    <span>dushyantha@hkbk.edu.in</span>
                  </p>
                  <p className="flex items-center gap-2 text-lg font-semibold text-gray-700 mt-1">
                    <Phone className="h-4 w-4 text-event-primary-blue" />
                    <span>+91 7337712423</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Send us a Message
            </h3>

            {submitted ? (
              <div className="flex items-center justify-center h-full min-h-96">
                <div className="text-center">
                  <div className="text-5xl mb-4">✓</div>
                  <p className="text-xl font-bold text-event-primary-blue">
                    Message Sent Successfully!
                  </p>
                  <p className="text-gray-600 mt-2">
                    We'll get back to you soon.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-event-primary-blue focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-event-primary-blue focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-event-primary-blue focus:border-transparent"
                    placeholder="Your mobile number"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-event-primary-blue focus:border-transparent resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-event-primary-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Send className="h-5 w-5" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
