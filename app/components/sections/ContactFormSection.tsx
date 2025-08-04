import {Image} from '@shopify/hydrogen';
import {useState} from 'react';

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
    <section className="md:py-16 py-8 px-4 md:px-16">
      <div className="flex flex-col md:flex-row justify-center items-center md:gap-10 gap-6">
        <div className="md:w-[60%] w-full">
          <h3 className="md:text-3xl text-2xl uppercase">
            Have a Cool Project?
          </h3>
          <h2 className="md:text-[44px] text-[40px] !-mt-1.5 uppercase text-[#FD6E0E] oswald-bold font-bold">
            Get in touch!
          </h2>

          <div className="w-full md:h-[500px] h-[320px] md:mt-16 mt-6">
            <Image
              src="/Images/Contact_Sec.jpg"
              alt=""
              height={500}
              width={500}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:w-[40%] bg-[#f4f4f4] md:py-16 py-8 md:px-8 px-4">
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/User.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686] bg-transparent"
            />
          </div>
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Phone.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686] bg-transparent"
            />
          </div>
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Mail_Light.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686] bg-transparent"
            />
          </div>
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Info.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686] bg-transparent"
            />
          </div>
          <div className="flex gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Pen.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <textarea
              placeholder="How can we help you? Feel free to get in touch!"
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686] border-none resize-none bg-transparent"
              rows={3}
            />
          </div>
          <div className="flex gap-2 mt-5 md:text-base text-sm">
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
          {message && (
            <div className={`mt-4 p-3 rounded ${
              messageType === 'success' 
                ? 'bg-green-100 text-green-700 border border-green-300' 
                : 'bg-red-100 text-red-700 border border-red-300'
            }`}>
              {message}
            </div>
          )}
          <button 
            onClick={handleSubmit}
            disabled={submitting}
            className="flex items-center justify-center gap-2 mt-10 uppercase bg-[#FD6E0E] text-white md:py-3 py-2 text-sm md:text-base md:w-[180px] w-[160px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Image
              src="/Images/Send.svg"
              alt=""
              height={20}
              width={20}
              className="w-5 h-5"
            />
            {submitting ? 'Sending...' : 'Get in Touch'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
