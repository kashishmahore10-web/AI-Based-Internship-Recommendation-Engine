import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaGraduationCap, FaCog, FaLightbulb, FaBriefcase, FaProjectDiagram, FaFilePdf, FaStar, FaTrophy, FaChevronDown, FaTimes } from 'react-icons/fa';
import axios from 'axios';

const AccordionSection = ({ title, icon, children, isOpen, onToggle }) => {
  // The 'isOpen' and 'onToggle' props are now passed down from the parent

  return (
    <div className="border border-gray-700 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center p-5 bg-[#1F2937] hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center space-x-4">
          {icon}
          <h3 className="font-bold text-lg text-white">{title}</h3>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <FaChevronDown className="text-gray-500" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-[#1F2937]"
          >
            <div className="p-6 border-t border-gray-700">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FormInput = ({ label, name, type = 'text', value, onChange, placeholder }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-600 bg-[#111827] text-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);

const ProfileHeader = ({ completion, score, badge }) => (
  <div className="bg-[#1F2937] p-6 rounded-xl shadow-lg mb-8 border border-gray-700 hover:border-blue-500 transition-all duration-300">
    <div className="flex flex-col md:flex-row items-center md:space-x-8">
      <div className="relative mb-4 md:mb-0">
        <img src="https://via.placeholder.com/120" alt="Profile" className="w-32 h-32 rounded-full ring-4 ring-blue-500 ring-offset-2 ring-offset-[#1F2937]" />
        <button className="absolute bottom-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-2 rounded-full hover:from-cyan-600 hover:to-blue-600">+</button>
      </div>
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-3xl font-bold text-white">{completion.name || 'User'}</h2>
        <p className="text-gray-400">{completion.course || 'Student'}</p>
        <div className="mt-4 flex flex-col md:flex-row md:items-center md:space-x-6">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-300">Profile Completion: {completion.profileCompletion || 0}%</p>
            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-1"><div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2.5 rounded-full" style={{ width: `${completion}%` }}></div></div>
          </div>
          <div className="flex items-center justify-center mt-4 md:mt-0 space-x-4">
            <div className="text-center">
              <p className="font-bold text-2xl text-cyan-400">{score}</p>
              <p className="text-sm text-gray-400">AI Score</p>
            </div>
            <div className="text-center">
              <FaTrophy className={`text-3xl ${badge === 'Expert' ? 'text-yellow-500' : 'text-gray-400'}`} />
              <p className="text-sm text-gray-400">{badge}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openAccordion, setOpenAccordion] = useState(null); // State to track the open accordion

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        // Handle case where user is not logged in
        return;
      }

      try {
        const config = { headers: { 'x-auth-token': token } };
        const res = await axios.get('/api/users/profile', config);
        setProfileData(res.data); // Set the entire user object to state
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleAccordionToggle = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleChange = (e, section) => {
    const { name, value } = e.target;
    if (section) {
        setProfileData(prev => ({
            ...prev,
            [section]: { ...prev[section], [name]: value },
        }));
    } else {
        setProfileData(prev => ({
            ...prev,
            [name]: value,
        }));
    }
  };

  const handleSave = async () => {
    console.log("Saving profile data:", profileData);
    const token = localStorage.getItem('token');
    try {
      const config = { headers: { 'x-auth-token': token } };
      const res = await axios.put('/api/users/profile', profileData.profile, config); // Send only the profile object
      alert('Profile updated successfully!');
      setProfileData(res.data.profile);
    } catch (err) {
      console.error('Failed to save profile:', err);
      alert('Failed to update profile.');
    }
  };

  if (loading) return <div className="text-white text-center mt-20">Loading Profile...</div>;
  if (!profileData) return <div className="text-white text-center mt-20">Please log in to view your profile.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-2 md:p-6 min-h-screen"
    >
      <ProfileHeader completion={{ name: profileData.name, course: profileData.profile.academics?.branch, profileCompletion: 80 }} score={88} badge="Expert" />

      <div className="space-y-4">
        <AccordionSection title="Personal Information" icon={<FaUser className="text-indigo-500" />} isOpen={openAccordion === 0} onToggle={() => handleAccordionToggle(0)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput label="Contact Number" name="contactNumber" value={profileData.profile.contactNumber || ''} onChange={(e) => handleChange(e, null)} placeholder="e.g., +1 234 567 890" />
            <FormInput label="Date of Birth" name="dob" type="date" value={profileData.profile.dob ? profileData.profile.dob.split('T')[0] : ''} onChange={(e) => handleChange(e, null)} />
            <FormInput label="City" name="city" value={profileData.profile.address?.city || ''} onChange={(e) => handleChange(e, 'address')} />
            <FormInput label="State" name="state" value={profileData.profile.address?.state || ''} onChange={(e) => handleChange(e, 'address')} />
          </div>
        </AccordionSection>

        <AccordionSection title="Academic Details" icon={<FaGraduationCap className="text-blue-500" />} isOpen={openAccordion === 1} onToggle={() => handleAccordionToggle(1)}>
          <p className="text-gray-400">Fields for Education Level, 10th/12th %, College, Course, Graduation Year, CGPA, Certifications.</p>
        </AccordionSection>

        <AccordionSection title="Skills" icon={<FaCog className="text-green-500" />} isOpen={openAccordion === 2} onToggle={() => handleAccordionToggle(2)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Skills</label>
              <div className="flex flex-wrap gap-2">
                {profileData.profile.skills.map((skill, index) => (
                  <span key={index} className="flex items-center bg-blue-900/50 text-blue-300 text-sm font-semibold px-3 py-1 rounded-full">
                    {skill}
                    <button className="ml-2 text-blue-400 hover:text-white"><FaTimes size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
            <FormInput label="Add a new skill" name="newSkill" placeholder="e.g., JavaScript" />
          </div>
        </AccordionSection>

        <AccordionSection title="Interests & Career Goals" icon={<FaLightbulb className="text-yellow-500" />} isOpen={openAccordion === 3} onToggle={() => handleAccordionToggle(3)}>
          <p className="text-gray-400">Checkboxes for Interested Domains and a textarea for Career Goals.</p>
        </AccordionSection>

        <AccordionSection title="Experience" icon={<FaBriefcase className="text-purple-500" />} isOpen={openAccordion === 4} onToggle={() => handleAccordionToggle(4)}>
          <p className="text-gray-400">Fields to add previous internships, freelance work, and portfolio links.</p>
        </AccordionSection>

        <AccordionSection title="Projects" icon={<FaProjectDiagram className="text-red-500" />} isOpen={openAccordion === 5} onToggle={() => handleAccordionToggle(5)}>
          <p className="text-gray-400">A section to list projects with title, description, tech stack, and links.</p>
        </AccordionSection>

        <AccordionSection title="Resume" icon={<FaFilePdf className="text-orange-500" />} isOpen={openAccordion === 6} onToggle={() => handleAccordionToggle(6)}>
          <p className="text-gray-400">An upload button for the user's PDF resume.</p>
        </AccordionSection>

        <AccordionSection title="Internship Preferences" icon={<FaStar className="text-pink-500" />} isOpen={openAccordion === 7} onToggle={() => handleAccordionToggle(7)}>
          <p className="text-gray-400">Settings for Internship Type, Duration, Stipend, and Scheme Preferences.</p>
        </AccordionSection>
      </div>

      <div className="mt-8 flex justify-end space-x-4">
        <button className="px-6 py-2 font-semibold text-gray-300 bg-[#1F2937] border border-gray-600 rounded-lg hover:bg-gray-700">
          View Public Profile
        </button>
        <button 
          onClick={handleSave}
          className="px-8 py-3 font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
        >
          Save Profile
        </button>
      </div>
    </motion.div>
  );

};

export default Profile;