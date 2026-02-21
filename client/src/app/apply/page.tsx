"use client";

import { useState } from "react";
import { SectionTag } from "@/components/SectionTag";
import { Button } from "@/components/Button";

export default function ApplyPage() {
    const [formData, setFormData] = useState({
        membership_type: "Primary Membership",
        name_of_incubator: "",
        website_link: "",
        phone: "",
        email: "",
        promoting_organization: "",
        year_of_starting: "",
        legal_status: "Society",
        establishment_supported_by: "",
        street_line_1: "",
        city: "",
        state: "Uttar Pradesh",
        postal_code: "",
        total_area: "",
        working_area: "",
        common_area: "",
        incubation_period: "",
        will_renew_contract: "Yes",
        startup_supported: "",
        dedicated_internet: "Yes",
        dedicated_software: "Yes",
        laboratories: "Yes",
        technical_experts_inhouse: "Yes",
        technical_experts_external: "Yes",
        is_member_of_isba: "No",
    });

    const [nomineeLetter, setNomineeLetter] = useState<File | null>(null);
    const [registrationCertificate, setRegistrationCertificate] = useState<File | null>(null);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<File | null>>) => {
        if (e.target.files && e.target.files.length > 0) {
            setter(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus("idle");
        setMessage("");

        const finalForm = {
            ...formData,
            will_renew_contract: formData.will_renew_contract === "Yes",
            dedicated_internet: formData.dedicated_internet === "Yes",
            dedicated_software: formData.dedicated_software === "Yes",
            laboratories: formData.laboratories === "Yes",
            technical_experts_inhouse: formData.technical_experts_inhouse === "Yes",
            technical_experts_external: formData.technical_experts_external === "Yes",
            is_member_of_isba: formData.is_member_of_isba === "Yes"
        };

        const payload = new FormData();
        // The backend expects the JSON object serialized as 'data' string
        payload.append("data", JSON.stringify(finalForm));

        if (nomineeLetter) payload.append("nomineeLetter", nomineeLetter);
        if (registrationCertificate) payload.append("registrationCertificate", registrationCertificate);

        try {
            const res = await fetch("http://localhost:5000/api/forms/apply", {
                method: "POST",
                body: payload // Browser sets multipart/form-data boundary automatically
            });

            const result = await res.json();

            if (res.ok) {
                setStatus("success");
                setMessage("Application submitted successfully! Our team will contact you soon.");
                // Reset form could go here
            } else {
                setStatus("error");
                setMessage(result.error || "Submission failed. Please check the fields.");
            }
        } catch (_err) {
            setStatus("error");
            setMessage("Server error during submission. If you are running locally, ensure the Express backend is running on :5000.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col bg-[var(--color-off-white)] min-h-screen">

            {/* SECTION: Hero */}
            <section className="bg-[var(--color-ink)] pt-32 pb-24 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <SectionTag className="mb-6">Apply to Incubate</SectionTag>
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.1] text-balance mb-6">
                        Take your healthcare idea from insight to impact.
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Join the cohort of 40+ startups changing healthcare from inside a public hospital.
                    </p>
                </div>
            </section>

            {/* SECTION: Form Area */}
            <section className="py-24">
                <div className="mx-auto max-w-3xl px-6 lg:px-8">

                    <div className="flex flex-col gap-8">

                        {status === "success" && (
                            <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl animate-in zoom-in duration-300">
                                <h3 className="font-bold text-lg mb-2">🎉 Application Received</h3>
                                <p>{message}</p>
                            </div>
                        )}

                        {status === "error" && (
                            <div className="bg-red-50 border border-red-200 text-red-800 p-6 rounded-xl animate-in zoom-in duration-300">
                                <h3 className="font-bold text-lg mb-2">⚠️ Error</h3>
                                <p>{message}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                            {/* Card 1: Membership Type */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                                <h3 className="font-display font-bold text-2xl mb-6 flex items-center gap-3 text-[var(--color-ink)]">
                                    <span className="w-8 h-8 rounded-full bg-teal-100 text-[var(--color-primary)] flex items-center justify-center text-sm">1</span>
                                    Select Membership Type
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <label className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all ${formData.membership_type === "Primary Membership"
                                            ? "border-[var(--color-primary)] bg-teal-50 shadow-sm"
                                            : "border-gray-200 hover:border-teal-200 hover:bg-gray-50"
                                        }`}>
                                        <input type="radio" name="membership_type" value="Primary Membership" checked={formData.membership_type === "Primary Membership"} onChange={handleInputChange} className="w-5 h-5 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900">Primary Membership</span>
                                            <span className="text-sm text-gray-500">Core incubation support and physical space.</span>
                                        </div>
                                    </label>
                                    <label className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all ${formData.membership_type === "Associate Membership"
                                            ? "border-[var(--color-primary)] bg-teal-50 shadow-sm"
                                            : "border-gray-200 hover:border-teal-200 hover:bg-gray-50"
                                        }`}>
                                        <input type="radio" name="membership_type" value="Associate Membership" checked={formData.membership_type === "Associate Membership"} onChange={handleInputChange} className="w-5 h-5 text-[var(--color-primary)] focus:ring-[var(--color-primary)]" />
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900">Associate Membership</span>
                                            <span className="text-sm text-gray-500">Virtual support and network access.</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Card 2: Entity Details */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                                <h3 className="font-display font-bold text-2xl mb-8 flex items-center gap-3 text-[var(--color-ink)]">
                                    <span className="w-8 h-8 rounded-full bg-teal-100 text-[var(--color-primary)] flex items-center justify-center text-sm">2</span>
                                    Entity & Contact Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">Name of Entity *</label>
                                        <input required type="text" name="name_of_incubator" value={formData.name_of_incubator} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="E.g. HealthTech Innovations" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">Email Address *</label>
                                        <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="founder@company.com" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">Phone Number *</label>
                                        <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="+91" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">Website Link</label>
                                        <input type="url" name="website_link" value={formData.website_link} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="https://" />
                                    </div>
                                    <div className="flex flex-col gap-2 md:col-span-2 pt-2">
                                        <label className="text-sm font-bold text-slate-700">Promoting Organization</label>
                                        <input type="text" name="promoting_organization" value={formData.promoting_organization} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="If applicable, enter host organization" />
                                    </div>
                                </div>
                            </div>

                            {/* Card 3: Address Details */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                                <h3 className="font-display font-bold text-2xl mb-8 flex items-center gap-3 text-[var(--color-ink)]">
                                    <span className="w-8 h-8 rounded-full bg-teal-100 text-[var(--color-primary)] flex items-center justify-center text-sm">3</span>
                                    Headquarters / Address
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                                    <div className="flex flex-col gap-2 md:col-span-2">
                                        <label className="text-sm font-bold text-slate-700">Street Address *</label>
                                        <input required type="text" name="street_line_1" value={formData.street_line_1} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="Block, Building, Street" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">City *</label>
                                        <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="City" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-bold text-slate-700">Postal Code *</label>
                                        <input required type="text" name="postal_code" value={formData.postal_code} onChange={handleInputChange} className="p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] bg-gray-50/50" placeholder="PIN Code" />
                                    </div>
                                </div>
                            </div>

                            {/* Card 4: Documents */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
                                <h3 className="font-display font-bold text-2xl mb-8 flex items-center gap-3 text-[var(--color-ink)]">
                                    <span className="w-8 h-8 rounded-full bg-teal-100 text-[var(--color-primary)] flex items-center justify-center text-sm">4</span>
                                    Required Documents
                                </h3>
                                <div className="grid grid-cols-1 gap-6 text-slate-800">
                                    <div className="flex flex-col gap-3 p-6 bg-gray-50 border border-gray-200 border-dashed rounded-2xl group hover:border-[var(--color-primary)]/50 transition-colors">
                                        <label className="text-sm font-bold">Nominee Letter (Required) *</label>
                                        <p className="text-xs text-slate-500 mb-2">Please upload a valid nominee letter from your promoting organization or official representative.</p>
                                        <input required type="file" onChange={(e) => handleFileChange(e, setNomineeLetter)} className="file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border file:border-teal-200 file:text-sm file:font-bold file:bg-teal-50 file:text-[var(--color-primary)] hover:file:bg-teal-100 transition-colors cursor-pointer" />
                                    </div>
                                    <div className="flex flex-col gap-3 p-6 bg-gray-50 border border-gray-200 border-dashed rounded-2xl group hover:border-[var(--color-primary)]/50 transition-colors">
                                        <label className="text-sm font-bold">Registration Certificate</label>
                                        <p className="text-xs text-slate-500 mb-2">Upload your company's registration or incorporation certificate if available.</p>
                                        <input type="file" onChange={(e) => handleFileChange(e, setRegistrationCertificate)} className="file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border file:border-teal-200 file:text-sm file:font-bold file:bg-teal-50 file:text-[var(--color-primary)] hover:file:bg-teal-100 transition-colors cursor-pointer" />
                                    </div>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#E67E22] hover:bg-[#d6701a] shadow-lg shadow-[#E67E22]/20 text-xl py-6 rounded-2xl mt-4"
                            >
                                {loading ? "Securely Submitting..." : "Submit Application \u2192"}
                            </Button>

                        </form>
                    </div>

                </div>
            </section>

        </div>
    );
}
