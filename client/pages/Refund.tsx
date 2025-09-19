import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";

export default function Refund() {
  return (
    <div className="min-h-screen relative bg-white">
      <Navigation />

      <div className="pt-20 pb-24 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/90 via-orange-50/85 to-yellow-50/90 backdrop-blur-sm"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-amber-200/50 p-8 sm:p-12">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-900 mb-6 drop-shadow-sm">
                Refund Policy
              </h1>
              <p className="text-xl text-amber-800/80">
                Our refund policy for The Wise Parrot services and applications
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">Application is not as described</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  An application is "not as described" if it is materially different from the application description or preview so be sure to "tell it like it is" when it comes to the features and functionality of items. If it turns out the application is "not as described" we are obligated to refund buyers of that item.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">Application doesn't work the way it should</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If an application doesn't work the way it should and can't easily be fixed we are obligated to refund buyers of the application. This includes situations where application has a problem that would have stopped a buyer from buying it if they'd known about the problem in the first place. If the application can be fixed, then we do so promptly by updating our application otherwise we are obligated to refund buyers of that application.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">Application has a security vulnerability</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If an application contains a security vulnerability and can't easily be fixed we are obligated to refund buyers of the application. If the application can be fixed, then we do so promptly by updating our application. If our application contains a security vulnerability that is not patched in an appropriate timeframe then we are obligated to refund buyers of that application.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">Application support is promised but not provided</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If we promise our buyers application support and we do not provide that support in accordance with the application support policy we are obligated to refund buyers who have purchased support.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">No refund scenario</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If our application is materially similar to the description and preview and works the way it should, there is generally no obligation to provide a refund in situations like the following:
                </p>
                <ul className="list-disc ml-6 mb-4 text-gray-700 leading-relaxed">
                  <li>Buyer doesn't want it after they've purchased it.</li>
                  <li>The application did not meet their expectations.</li>
                  <li>Buyer is not satisfied with the current feature availability of the service.</li>
                  <li>Buyer simply changed their mind.</li>
                  <li>Buyer bought a service by mistake.</li>
                  <li>Buyer does not have sufficient expertise to use the application.</li>
                  <li>Buyer asks for goodwill.</li>
                  <li>Problems originated from the API providing organization.</li>
                </ul>
                <div className="bg-orange-50/80 backdrop-blur-sm border-l-4 border-orange-400 p-4 mb-4 rounded-r-lg shadow-sm">
                  <p className="text-gray-700 font-medium">
                    ⚠️ Important: No refund will be provided after 30 days from the purchase of a service.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">Force Refund</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We hold the authority to refund buyer purchase by force without any request from buyer end. Force refund will stop app access as well as support access by denying purchase code with immediate action.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4 border-b-2 border-amber-200 pb-2">Refund Request</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If a buyer is eligible to get a refund then he/she must open a support ticket.
                </p>
                
                <div className="bg-amber-50/70 backdrop-blur-sm p-6 rounded-lg mb-4 border border-amber-200/50 shadow-sm">
                  <h3 className="text-lg font-semibold text-amber-900 mb-4">How to Request a Refund</h3>
                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-medium">Step 1:</span> Contact our support team</p>
                    <p><span className="font-medium">Email:</span> hello@thewiseparrot.com</p>
                    <p><span className="font-medium">Support:</span> +91 91563 73983</p>
                    <p><span className="font-medium">Address:</span> Unit-508, Sky Max Mall, near Datta Mandir chowk, Konark Nagar, Clover Park, Viman Nagar, Pune, Maharashtra 411014</p>
                  </div>
                  <div className="mt-4 p-3 bg-amber-100/80 backdrop-blur-sm rounded border border-amber-300/50">
                    <p className="text-sm text-amber-800">
                      <strong>Note:</strong> Please include your purchase details and reason for refund request when contacting support.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <EnhancedFooter />
    </div>
  );
}
