import {Link} from '@remix-run/react';
import { Mail, MessageCircle, User, Phone, Info, Pen } from 'lucide-react';
import {useState} from 'react';
import {motion} from 'framer-motion';

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
    agreedToTerms: false
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear message when user starts typing
    if (message) {
      setMessage('');
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.name.trim()) {
      setMessage('Please enter your name');
      setMessageType('error');
      return;
    }

    if (!validateEmail(formData.email)) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      return;
    }

    if (!formData.message.trim()) {
      setMessage('Please enter your message');
      setMessageType('error');
      return;
    }

    if (!formData.agreedToTerms) {
      setMessage('Please agree to the terms and conditions');
      setMessageType('error');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json() as { success: boolean; message: string };

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setMessage(data.message || 'Thank you for your message! We\'ll get back to you soon.');
      setMessageType('success');
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
        agreedToTerms: false
      });
    } catch (error) {
      console.error('Error:', error);
      setMessage((error as Error).message || 'Something went wrong. Please try again later.');
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.section 
      className="py-12 mx-4 md:mx-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex flex-col md:flex-row gap-12">
        <motion.div 
          className="md:w-[55%]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h2 
            className="md:text-6xl text-3xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Style Your Space with Exclusive Member Perks
          </motion.h2>
          <motion.p 
            className="md:text-xl md:w-10/12 !py-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Reserve your stay in just a few steps and look forward to relaxing
            moments in refined surroundings.
          </motion.p>
          <motion.div 
            className="flex gap-6 mt-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link
              to=""
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg
                width="24"
                height="24"
                fill="#000"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  d="M22.5 12.063c0-5.799-4.702-10.5-10.5-10.5s-10.5 4.7-10.5 10.5c0 5.24 3.84 9.584 8.86 10.373v-7.337H7.692v-3.037h2.666V9.75c0-2.63 1.568-4.085 3.966-4.085 1.15 0 2.351.205 2.351.205v2.584h-1.324c-1.304 0-1.712.81-1.712 1.64v1.97h2.912l-.465 3.036H13.64v7.337c5.02-.788 8.859-5.131 8.859-10.373Z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </Link>

            <Link
              to=""
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg
                width="24"
                height="24"
                fill="#000"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M16.375 3.25a4.388 4.388 0 0 1 4.375 4.375v8.75a4.388 4.388 0 0 1-4.375 4.375h-8.75a4.389 4.389 0 0 1-4.375-4.375v-8.75A4.388 4.388 0 0 1 7.625 3.25h8.75Zm0-1.75h-8.75C4.256 1.5 1.5 4.256 1.5 7.625v8.75c0 3.369 2.756 6.125 6.125 6.125h8.75c3.369 0 6.125-2.756 6.125-6.125v-8.75c0-3.369-2.756-6.125-6.125-6.125Z"></path>
                <path d="M17.688 7.625a1.313 1.313 0 1 1 0-2.625 1.313 1.313 0 0 1 0 2.625Z"></path>
                <path d="M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7Zm0-1.75a5.25 5.25 0 1 0 0 10.5 5.25 5.25 0 0 0 0-10.5Z"></path>
              </svg>
            </Link>
            <Link
              to=""
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-youtube-icon lucide-youtube"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </Link>
            <Link
              to=""
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <svg
                width="24"
                height="24"
                fill="#000"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.229 6.229 0 0 1-1.137-.966c-.849-.971-1.166-1.956-1.282-2.645h.004c-.097-.573-.057-.943-.05-.943h-3.865v14.943c0 .2 0 .399-.008.595 0 .024-.003.046-.004.073 0 .01 0 .022-.003.033v.009a3.28 3.28 0 0 1-1.65 2.604 3.226 3.226 0 0 1-1.6.422c-1.8 0-3.26-1.468-3.26-3.281 0-1.814 1.46-3.282 3.26-3.282.341 0 .68.054 1.004.16l.005-3.936a7.178 7.178 0 0 0-5.532 1.62 7.583 7.583 0 0 0-1.655 2.04c-.163.281-.779 1.412-.853 3.246-.047 1.04.266 2.12.415 2.565v.01c.093.262.457 1.158 1.049 1.913a7.855 7.855 0 0 0 1.674 1.58v-.01l.009.01c1.87 1.27 3.945 1.187 3.945 1.187.359-.015 1.562 0 2.928-.647 1.515-.718 2.377-1.787 2.377-1.787a7.43 7.43 0 0 0 1.296-2.153c.35-.92.466-2.022.466-2.462V8.273c.047.028.672.441.672.441s.9.577 2.303.952c1.006.267 2.363.324 2.363.324V6.153c-.475.052-1.44-.098-2.429-.59Z"></path>
              </svg>
            </Link>
          </motion.div>
        </motion.div>
        <motion.div 
          className="md:w-[45%]"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div 
            className="bg-[#F1F1F1] flex justify-between items-center py-4 px-6 rounded-lg md:w-11/12 mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="outline-none w-11/12"
            />
            <User className="w-5 h-5 opacity-50" />
          </motion.div>
          <motion.div 
            className="bg-[#F1F1F1] flex justify-between items-center py-4 px-6 rounded-lg md:w-11/12 mx-auto my-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="outline-none w-11/12"
            />
            <Phone className="w-5 h-5 opacity-50" />
          </motion.div>
          <motion.div 
            className="bg-[#F1F1F1] flex justify-between items-center py-4 px-6 rounded-lg md:w-11/12 mx-auto mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="outline-none w-11/12"
            />
            <Mail className="w-5 h-5 opacity-50" />
          </motion.div>
          <motion.div 
            className="bg-[#F1F1F1] flex justify-between items-center py-4 px-6 rounded-lg md:w-11/12 mx-auto mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              className="outline-none w-11/12"
            />
            <Info className="w-5 h-5 opacity-50" />
          </motion.div>
          <motion.div 
            className="bg-[#F1F1F1] flex justify-between py-4 px-6 rounded-lg md:w-11/12 mx-auto mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.8 }}
          >
            <textarea
              placeholder="Message"
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              className="outline-none w-11/12 resize-none h-32"
            />
            <MessageCircle className="w-5 h-5 opacity-50" />
          </motion.div>
          <div className="md:w-11/12 mx-auto mb-6">
            <div className="flex gap-2 md:text-base text-sm">
              <input
                type="checkbox"
                checked={formData.agreedToTerms}
                onChange={(e) => handleInputChange('agreedToTerms', e.target.checked)}
                className=""
              />
              <p className="text-[#A5A19F]">
                I agree that my submitted data is being
                <span className="underline"> collected and stored</span>
              </p>
            </div>
          </div>
          {message && (
            <div className={`md:w-11/12 mx-auto mb-6 p-3 rounded ${
              messageType === 'success'
                ? 'bg-green-100 text-green-700 border border-green-300'
                : 'bg-red-100 text-red-700 border border-red-300'
            }`}>
              {message}
            </div>
          )}
          <div className="md:w-11/12 mx-auto">
            <motion.button
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-[#F5A759] w-full py-3 cursor-pointer rounded-full font-semibold text-black/80 disabled:opacity-50 disabled:cursor-not-allowed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, delay: 1.0 }}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ContactFormSection;
