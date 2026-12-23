import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  formatShortDate,
  validateEnquiryForm,
  type EnquiryErrors,
  type EnquiryFormValues,
  type SubmittedEnquiry,
} from '../utils/ecosystem';

interface VisionContactSectionProps {
  prefilledDivision: string;
  prefilledBrief: string;
  shortlistedTitles: string[];
  submittedEnquiries: SubmittedEnquiry[];
  onSubmitEnquiry: (values: EnquiryFormValues) => void;
}

const DIVISION_OPTIONS = [
  'Integrated Ecosystem (All Three Pillars)',
  'SKY Prosperity Club',
  'NatureChain WEB4',
  'Global PMC',
  'SKY Global Marketplace',
  'SKY Co-Pilot Integration',
  'Global Business Academy',
];

const CORRIDOR_OPTIONS = [
  'India – Vietnam',
  'Vietnam – India',
  'Thailand',
  'Dubai / UAE',
  'Global / Multi-Market',
];

export function VisionContactSection({
  prefilledDivision,
  prefilledBrief,
  shortlistedTitles,
  submittedEnquiries,
  onSubmitEnquiry,
}: VisionContactSectionProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: '',
    organization: '',
    email: '',
    division: prefilledDivision || DIVISION_OPTIONS[0],
    corridor: CORRIDOR_OPTIONS[0],
    brief: prefilledBrief,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (prefilledDivision) {
      setValues((prev) => ({ ...prev, division: prefilledDivision }));
    }
  }, [prefilledDivision]);

  useEffect(() => {
    if (prefilledBrief) {
      setValues((prev) => ({ ...prev, brief: prefilledBrief }));
    }
  }, [prefilledBrief]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedNotice(false);
      return;
    }

    onSubmitEnquiry(values);
    setSubmittedNotice(true);
    setValues({
      fullName: '',
      organization: '',
      email: '',
      division: DIVISION_OPTIONS[0],
      corridor: CORRIDOR_OPTIONS[0],
      brief: '',
    });
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28 bg-[#F6F7F5]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Vision / Mission / Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-16 border-b border-[rgba(17,21,24,0.12)]">
          <div>
            <p className="text-[12px] font-medium text-[#0E3B2E] mb-3">Our Vision</p>
            <p className="text-[15px] leading-[1.68] text-[#2A3136]">
              To build a globally connected ecosystem where sustainable tourism, holistic wellness,
              environmental innovation, and international entrepreneurship work together to create
              lasting prosperity.
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#0E3B2E] mb-3">Our Mission</p>
            <p className="text-[15px] leading-[1.68] text-[#2A3136]">
              To unite SKY Prosperity Club, NatureChain, and Global PMC under a collaborative
              platform that connects travelers, hospitality operators, technology providers, and
              international businesses through responsible innovation.
            </p>
          </div>
          <div>
            <p className="text-[12px] font-medium text-[#856638] mb-3">Our Philosophy</p>
            <p className="font-display text-[26px] leading-[1.2] text-[#111518]">
              One Earth. One Ecosystem. Shared Prosperity.
            </p>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#5B656D]">
              Travel Globally. Live Holistically. Innovate Sustainably. Grow Together.
            </p>
          </div>
        </div>

        {/* Partnership & Enquiry Form */}
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[13px] font-medium text-[#0E3B2E] mb-3">Partnership Intake</p>
              <h2 className="font-display text-[clamp(2rem,3.2vw,2.85rem)] font-medium leading-[1.1] text-[#111518] [text-wrap:balance]">
                Initiate an Ecosystem Enquiry
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#4B555C]">
                Direct hospitality partnerships, sustainability assessments, cross-border consulting
                mandates, or Co-Pilot integration enquiries to the relevant division lead.
              </p>
            </div>

            <div className="pt-6 border-t border-[rgba(17,21,24,0.1)] text-[13px] leading-[1.6] text-[#5B656D]">
              <p className="font-medium text-[#111518]">Recommended Umbrella Identity</p>
              <p className="mt-1">
                SKY PROSPERITY GROUP Private Limited is proposed as the coordinating corporate
                identity, subject to confirmation of legal ownership and inter-company agreements
                with all three brands.
              </p>
            </div>

            {submittedEnquiries.length > 0 && (
              <div className="pt-6 border-t border-[rgba(17,21,24,0.1)]">
                <p className="text-[12px] font-medium text-[#0E3B2E] mb-3">
                  Saved Enquiries in This Browser ({submittedEnquiries.length})
                </p>
                <div className="space-y-3">
                  {submittedEnquiries.slice(0, 3).map((entry) => (
                    <div
                      key={entry.id}
                      data-testid="saved-enquiry-item"
                      className="py-3 border-b border-[rgba(17,21,24,0.08)] text-[13px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-[#111518] truncate">
                          {entry.organization || entry.fullName}
                        </span>
                        <span className="font-mono text-[11px] text-[#667077] shrink-0">
                          {formatShortDate(entry.submittedAt)}
                        </span>
                      </div>
                      <p className="text-[#5B656D] mt-0.5 truncate">
                        {entry.division} · {entry.corridor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white border border-[rgba(17,21,24,0.1)] p-7 md:p-10 space-y-6"
          >
            {submittedNotice && (
              <div
                role="status"
                className="flex items-start gap-3 p-4 bg-[#EEF4F1] border border-[#0E3B2E]/25 text-[#0E3B2E] text-[14px]"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium">Enquiry recorded locally</p>
                  <p className="text-[13px] text-[#2A4C40] mt-0.5">
                    Your brief has been saved in this session’s enquiry log. Connect a backend CRM
                    endpoint to dispatch automated division routing emails.
                  </p>
                </div>
              </div>
            )}

            {shortlistedTitles.length > 0 && (
              <div className="pb-4 border-b border-[rgba(17,21,24,0.09)] text-[13px] text-[#4B555C]">
                <span className="font-medium text-[#111518]">Attached shortlist: </span>
                {shortlistedTitles.join(' · ')}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[13px] font-medium text-[#111518] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Ananya Mehta"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.18)] rounded-sm text-[14px] text-[#111518] focus:outline-none focus:border-[#0E3B2E]"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-[12px] text-[#9A2B24]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-org"
                  className="block text-[13px] font-medium text-[#111518] mb-2"
                >
                  Organization
                </label>
                <input
                  id="enquiry-org"
                  type="text"
                  value={values.organization}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, organization: e.target.value }))
                  }
                  placeholder="Company or hotel group"
                  className="w-full px-3.5 py-2.5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.18)] rounded-sm text-[14px] text-[#111518] focus:outline-none focus:border-[#0E3B2E]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-[13px] font-medium text-[#111518] mb-2"
                >
                  Work Email *
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="name@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.18)] rounded-sm text-[14px] text-[#111518] focus:outline-none focus:border-[#0E3B2E]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-[12px] text-[#9A2B24]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-corridor"
                  className="block text-[13px] font-medium text-[#111518] mb-2"
                >
                  Market Corridor
                </label>
                <select
                  id="enquiry-corridor"
                  value={values.corridor}
                  onChange={(e) => setValues((prev) => ({ ...prev, corridor: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.18)] rounded-sm text-[14px] text-[#111518] focus:outline-none focus:border-[#0E3B2E]"
                >
                  {CORRIDOR_OPTIONS.map((corridor) => (
                    <option key={corridor} value={corridor}>
                      {corridor}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-division"
                className="block text-[13px] font-medium text-[#111518] mb-2"
              >
                Primary Division or Track
              </label>
              <select
                id="enquiry-division"
                value={values.division}
                onChange={(e) => setValues((prev) => ({ ...prev, division: e.target.value }))}
                className="w-full px-3.5 py-2.5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.18)] rounded-sm text-[14px] text-[#111518] focus:outline-none focus:border-[#0E3B2E]"
              >
                {DIVISION_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
                {prefilledDivision && !DIVISION_OPTIONS.includes(prefilledDivision) && (
                  <option value={prefilledDivision}>{prefilledDivision}</option>
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-brief"
                className="block text-[13px] font-medium text-[#111518] mb-2"
              >
                Project Overview *
              </label>
              <textarea
                id="enquiry-brief"
                rows={4}
                value={values.brief}
                onChange={(e) => setValues((prev) => ({ ...prev, brief: e.target.value }))}
                placeholder="Describe your hospitality project, sustainability initiative, or cross-border expansion goals."
                aria-invalid={Boolean(errors.brief)}
                className="w-full px-3.5 py-2.5 bg-[#F6F7F5] border border-[rgba(17,21,24,0.18)] rounded-sm text-[14px] text-[#111518] focus:outline-none focus:border-[#0E3B2E] resize-y"
              />
              {errors.brief && (
                <p className="mt-1.5 text-[12px] text-[#9A2B24]">{errors.brief}</p>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[12px] text-[#667077]">
                Enquiries are saved locally in this preview for demonstration.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0E3B2E] text-white text-[14px] font-medium rounded-sm hover:bg-[#144D3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B2E]"
              >
                Submit Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
