"use client";

import { useState, useMemo } from "react";
import { SectionTag } from "@/components/SectionTag";
import { contact } from "@/lib/data";
import { Button } from "@/components/Button";
import { Calendar, Clock, User, Mail, MessageSquare, ChevronLeft } from "lucide-react";

export default function ContactPage() {
    const [step, setStep] = useState<1 | 2>(1);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [feedbackMsg, setFeedbackMsg] = useState("");

    // Generate next 14 days for the scroller
    const availableDates = useMemo(() => {
        const dates = [];
        const today = new Date();
        for (let i = 0; i < 14; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            if (date.getDay() !== 0) { // Skip Sundays
                dates.push(date);
            }
        }
        return dates;
    }, []);

    // Generate time slots
    const timeSlots = useMemo(() => {
        const slots = [];
        for (let h = 9; h <= 16; h++) {
            slots.push(`${h === 12 ? 12 : h % 12}:00 ${h >= 12 ? 'PM' : 'AM'}`);
            if (h !== 16) {
                slots.push(`${h === 12 ? 12 : h % 12}:30 ${h >= 12 ? 'PM' : 'AM'}`);
            }
        }
        return slots;
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleContinue = () => {
        if (selectedDate && selectedTime) setStep(2);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus("idle");

        if (!form.name || !form.email || !selectedDate || !selectedTime || !form.message) {
            setStatus("error");
            setFeedbackMsg("Please fill in all required fields.");
            setLoading(false);
            return;
        }

        // Construct complete datetime
        const appointmentDateTime = new Date(selectedDate);
        const [time, period] = selectedTime.split(" ");
        const [hours, mins] = time.split(":");
        let h = parseInt(hours);
        if (period === "PM" && h !== 12) h += 12;
        if (period === "AM" && h === 12) h = 0;
        appointmentDateTime.setHours(h, parseInt(mins), 0, 0);

        const bookingData = {
            ...form,
            appointmentDate: appointmentDateTime.toISOString(),
        };

        try {
            const res = await fetch("http://localhost:5000/api/appointments/book", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingData),
            });

            const data = await res.json();

            if (res.ok && data?.success !== false) {
                setStatus("success");
                setFeedbackMsg("Appointment booked successfully! We will be in touch.");
                setStep(1);
                setForm({ name: "", email: "", message: "" });
                setSelectedDate(null);
                setSelectedTime(null);
            } else {
                setStatus("error");
                setFeedbackMsg(data?.message || "Booking failed. Please try again.");
            }
        } catch (_err) {
            setStatus("error");
            setFeedbackMsg("Server error handling your request. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col bg-[var(--color-off-white)] min-h-screen">

            {/* SECTION: Hero */}
            <section className="bg-[var(--color-ink)] py-24 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <SectionTag className="mb-6">Contact Us</SectionTag>
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.1] text-balance mb-6">
                        Let&apos;s build the future together.
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Whether you&apos;re a startup, mentor, investor, or just curious — reach out to us.
                    </p>
                </div>
            </section>

            {/* SECTION: Contact Split */}
            <section className="-mt-12 relative z-10 pb-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 shadow-2xl rounded-3xl overflow-hidden bg-white">

                        {/* Left (Info) */}
                        <div className="xl:col-span-2 bg-[var(--color-ink-mid)] p-10 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute inset-0 bg-dot-pattern opacity-10"></div>
                            <div className="relative z-10">
                                <h2 className="font-display text-4xl font-bold mb-8">Get in Touch</h2>
                                <div className="flex flex-col gap-8">
                                    <div className="flex gap-4 items-start">
                                        <span className="text-2xl text-[var(--color-primary)] mt-1">📍</span>
                                        <div>
                                            <h4 className="font-bold uppercase tracking-wider text-xs text-slate-400 mb-1">Visit Us</h4>
                                            <p className="text-lg leading-relaxed">{contact.address}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 items-start">
                                        <span className="text-2xl text-[var(--color-primary)] mt-1">✉️</span>
                                        <div>
                                            <h4 className="font-bold uppercase tracking-wider text-xs text-slate-400 mb-1">Email</h4>
                                            <p className="text-lg">{contact.emails.join(" | ")}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 items-start">
                                        <span className="text-2xl text-[var(--color-primary)] mt-1">📱</span>
                                        <div>
                                            <h4 className="font-bold uppercase tracking-wider text-xs text-slate-400 mb-1">WhatsApp</h4>
                                            <p className="text-lg">{contact.whatsapp}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="relative z-10 mt-16 pt-12 border-t border-white/10">
                                <h4 className="font-bold uppercase tracking-wider text-xs text-slate-400 mb-4">Quick Connects</h4>
                                <div className="flex gap-4 font-bold text-sm">
                                    <a href="#" className="hover:text-[var(--color-primary)] transition-colors">Startups</a> •
                                    <a href="#" className="hover:text-[var(--color-primary)] transition-colors">Partners</a> •
                                    <a href="#" className="hover:text-[var(--color-primary)] transition-colors">Media</a>
                                </div>
                            </div>
                        </div>

                        {/* Right (Form) */}
                        <div className="xl:col-span-3 p-10 lg:p-12 flex flex-col justify-center">

                            {status === "success" && (
                                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl mb-6">
                                    {feedbackMsg}
                                </div>
                            )}
                            {status === "error" && (
                                <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl mb-6">
                                    {feedbackMsg}
                                </div>
                            )}

                            {step === 1 ? (
                                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                    <h2 className="font-display text-3xl font-bold text-[var(--color-ink)] mb-1">Book an Appointment</h2>
                                    <p className="text-slate-500 mb-8">Select a date and time to speak with our incubation team.</p>

                                    {/* Date Selection */}
                                    <div className="mb-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Calendar className="w-5 h-5 text-[var(--color-primary)]" />
                                            <h3 className="font-bold text-lg">Select Date</h3>
                                        </div>
                                        <div className="flex gap-3 overflow-x-auto pb-4 pt-1 snap-x no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                                            {availableDates.map((date, i) => {
                                                const isSelected = selectedDate?.toDateString() === date.toDateString();
                                                const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                                                const dayNum = date.getDate();
                                                const monthName = date.toLocaleDateString('en-US', { month: 'short' });

                                                return (
                                                    <button
                                                        key={i}
                                                        type="button"
                                                        onClick={() => setSelectedDate(date)}
                                                        className={`snap-start shrink-0 flex flex-col items-center justify-center w-20 h-24 rounded-2xl border transition-all ${isSelected
                                                                ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white shadow-md shadow-[#1AA080]/30 transform -translate-y-1"
                                                                : "bg-white border-gray-200 text-slate-600 hover:border-[var(--color-primary)] hover:bg-teal-50"
                                                            }`}
                                                    >
                                                        <span className={`text-xs font-bold uppercase ${isSelected ? 'text-teal-100' : 'text-slate-400'}`}>{dayName}</span>
                                                        <span className={`text-2xl font-display font-bold my-1 ${isSelected ? 'text-white' : 'text-[var(--color-ink)]'}`}>{dayNum}</span>
                                                        <span className={`text-xs ${isSelected ? 'text-teal-100' : 'text-slate-500'}`}>{monthName}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Time Selection */}
                                    {selectedDate && (
                                        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 mb-8">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Clock className="w-5 h-5 text-[var(--color-primary)]" />
                                                <h3 className="font-bold text-lg">Select Time</h3>
                                            </div>
                                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                                {timeSlots.map((time, i) => {
                                                    const isSelected = selectedTime === time;
                                                    return (
                                                        <button
                                                            key={i}
                                                            type="button"
                                                            onClick={() => setSelectedTime(time)}
                                                            className={`py-3 px-2 rounded-xl text-sm font-bold transition-all border ${isSelected
                                                                    ? "bg-[var(--color-ink)] border-[var(--color-ink)] text-white shadow-md"
                                                                    : "bg-white border-gray-200 text-slate-600 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                                                                }`}
                                                        >
                                                            {time}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {selectedDate && selectedTime && (
                                        <Button
                                            onClick={handleContinue}
                                            className="w-full mt-4 bg-[#E67E22] hover:bg-[#d6701a] py-6 text-lg rounded-2xl shadow-lg shadow-[#E67E22]/20 transition-transform active:scale-95 animate-in fade-in zoom-in"
                                        >
                                            Continue with {selectedTime} &rarr;
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                    <button
                                        onClick={() => setStep(1)}
                                        className="flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-[var(--color-primary)] transition-colors mb-6"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Back to calendar
                                    </button>

                                    <h2 className="font-display text-3xl font-bold text-[var(--color-ink)] mb-6">Your Details</h2>

                                    {/* Selection Summary Header */}
                                    <div className="bg-teal-50 border border-teal-100 p-4 rounded-xl flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)]">
                                                <Calendar className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-slate-500 font-medium">Selected Slot</p>
                                                <p className="font-bold text-[var(--color-ink)]">
                                                    {selectedDate?.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {selectedTime}
                                                </p>
                                            </div>
                                        </div>
                                        <button onClick={() => setStep(1)} className="text-sm font-bold text-[var(--color-primary)] hover:underline">Change</button>
                                    </div>

                                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <User className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Enter your full name"
                                                className="w-full pl-12 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-all"
                                            />
                                        </div>

                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Mail className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="Enter your email address"
                                                className="w-full pl-12 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-all"
                                            />
                                        </div>

                                        <div className="relative">
                                            <div className="absolute top-4 left-4 pointer-events-none">
                                                <MessageSquare className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <textarea
                                                required
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                rows={4}
                                                placeholder="What's this meeting about?"
                                                className="w-full pl-12 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition-all resize-none"
                                            ></textarea>
                                        </div>

                                        <Button type="submit" disabled={loading} size="lg" className="w-full mt-4 py-5 text-lg rounded-2xl">
                                            {loading ? "Confirming..." : "Confirm Booking"}
                                        </Button>
                                    </form>
                                </div>
                            )}

                        </div>

                    </div>
                </div>
            </section>

            {/* SECTION: Map Embed */}
            <section className="h-[400px] w-full bg-slate-200">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4644.106447968175!2d77.52973669038884!3d28.43420912083827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc05b6a0c8273%3A0xcff4548bd51c4894!2sGovernment%20Institute%20of%20Medical%20Sciences%E2%80%8B!5e0!3m2!1sen!2sin!4v1746092025926!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="GIMS Map"
                ></iframe>
            </section>

        </div>
    );
}
