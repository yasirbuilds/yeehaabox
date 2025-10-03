import {motion} from 'framer-motion';
import {useState} from 'react';

const JoinSection = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setMessage(data.message || 'Thank you for subscribing!');
      setMessageType('success');
      setEmail('');
    } catch (error) {
      console.error('Error:', error);
      setMessage(error.message || 'Something went wrong. Please try again later.');
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <motion.section 
      className="py-12 mx-4 md:mx-12 text-white"
      id="join"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="md:min-h-[80vh] min-h-[400px] bg-[url('/image/Join_Img.png')] bg-cover bg-center rounded-2xl"
        initial={{ scale: 0.95 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="md:min-h-[80vh] min-h-[400px] flex flex-col justify-end md:px-8 px-4 md:pb-10 pb-6 md:w-7/12">
          <motion.h2 
            className="md:text-6xl text-3xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Stay in the Loop
          </motion.h2>
          <motion.p 
            className="md:text-xl !py-5 text-[#FDFAF7]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Be the first to know about exclusive deals, new arrivals & lifestyle
            tips.
          </motion.p>
          <motion.div 
            className="flex items-center justify-between bg-white rounded-full w-full md:w-[420px] mt-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.input
              type="email"
              placeholder="Type your email address"
              className="md:w-8/12 p-3 rounded-l-full text-black outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !submitting) {
                  handleSubmit();
                }
              }}
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button 
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80 mr-1 disabled:opacity-50"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.9 }}
              whileHover={{ scale: 1.05, backgroundColor: "#E6965A" }}
              whileTap={{ scale: 0.95 }}
            >
              {submitting ? 'Joining...' : 'Join Now'}
            </motion.button>
          </motion.div>
          {message && (
            <motion.div
              className={`text-sm mt-3 ${messageType === 'error' ? 'text-red-300' : 'text-green-300'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {message}
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default JoinSection;
