"use client";
import { useState } from "react";

interface LeadDrawerProps {
  open: boolean;
  onClose: () => void;
  defaultValues?: {
    treatment?: string;
    location?: string;
    date?: string;
  };
}

export function LeadDrawer({ open, onClose, defaultValues }: LeadDrawerProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    whoFor: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    pickupLocation: "",
    travelServices: false,
    selectedDate: "",
    selectedTime: "",
    selectedDoctor: "",
    selectedClinic: ""
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    try {
      const leadData = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: `Treatment: ${formData.whoFor || 'General inquiry'}\nDate: ${formData.selectedDate}\nDoctor: ${formData.selectedDoctor}\nClinic: ${formData.selectedClinic}`,
        dateFrom: formData.selectedDate ? new Date(formData.selectedDate).toISOString() : undefined,
        kvkkConsent: true,
      };

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData),
      });

      const result = await response.json();

      if (result.ok) {
        alert(result.message || 'Thank you! We will contact you soon.');
        onClose();
        setStep(1);
        setFormData({
          whoFor: "",
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          dateOfBirth: "",
          gender: "",
          pickupLocation: "",
          travelServices: false,
          selectedDate: "",
          selectedTime: "",
          selectedDoctor: "",
          selectedClinic: ""
        });
      } else {
        alert(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm">
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-cardLg overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-ink-800">Book Your Treatment</h2>
              <p className="text-sm text-ink-600">Complete your booking in 2 simple steps</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-ink-400 hover:text-ink-600 transition-colors"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center mb-8">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 1 ? 'bg-brand-600 text-white' : 'bg-slate-200 text-ink-400'
            }`}>
              1
            </div>
            <div className={`flex-1 h-1 mx-2 ${
              step >= 2 ? 'bg-brand-600' : 'bg-slate-200'
            }`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= 2 ? 'bg-brand-600 text-white' : 'bg-slate-200 text-ink-400'
            }`}>
              2
            </div>
          </div>

          {/* Step 1: Patient Information */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-ink-800">Patient Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Who is this treatment for?
                </label>
                <select
                  value={formData.whoFor}
                  onChange={(e) => handleInputChange('whoFor', e.target.value)}
                  className="input"
                >
                  <option value="">Select...</option>
                  <option value="myself">Myself</option>
                  <option value="family">Family Member</option>
                  <option value="friend">Friend</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="input"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="input"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="input"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="input"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-2">
                    Gender
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="input"
                  >
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Pickup Location
                </label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => handleInputChange('pickupLocation', e.target.value)}
                  className="input"
                  placeholder="Airport, Hotel, or Address"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="travelServices"
                  checked={formData.travelServices}
                  onChange={(e) => handleInputChange('travelServices', e.target.checked)}
                  className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-brand-500"
                />
                <label htmlFor="travelServices" className="text-sm text-ink-700">
                  I need travel services (accommodation, transportation)
                </label>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!formData.firstName || !formData.lastName || !formData.email}
                className="btn w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Step 2
              </button>
            </div>
          )}

          {/* Step 2: Select Date & Time */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-ink-800">Select Date & Time</h3>
              
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={formData.selectedDate}
                  onChange={(e) => handleInputChange('selectedDate', e.target.value)}
                  className="input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Preferred Time
                </label>
                <select
                  value={formData.selectedTime}
                  onChange={(e) => handleInputChange('selectedTime', e.target.value)}
                  className="input"
                >
                  <option value="">Select time...</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Select Doctor (Optional)
                </label>
                <select
                  value={formData.selectedDoctor}
                  onChange={(e) => handleInputChange('selectedDoctor', e.target.value)}
                  className="input"
                >
                  <option value="">Any available doctor</option>
                  <option value="dr-sarah">Dr. Sarah Johnson</option>
                  <option value="dr-michael">Dr. Michael Chen</option>
                  <option value="dr-emma">Dr. Emma Rodriguez</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-2">
                  Select Clinic (Optional)
                </label>
                <select
                  value={formData.selectedClinic}
                  onChange={(e) => handleInputChange('selectedClinic', e.target.value)}
                  className="input"
                >
                  <option value="">Any available clinic</option>
                  <option value="clinic-1">Multispecialty Health Center</option>
                  <option value="clinic-2">MediLife Clinic</option>
                  <option value="clinic-3">Advanced Medical Center</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="btn-ghost flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!formData.selectedDate || !formData.selectedTime}
                  className="btn flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Book Treatment
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
    </svg>
  );
}
