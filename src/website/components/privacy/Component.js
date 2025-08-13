import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "./component.css";

const Component = () => {

  const { pathname } = useLocation();   

  useEffect(() => {
   
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <div className="privacy-top">
        <div className="container">
          <div className="row">
            <div className="col-sm-2"></div>
            <div className="col-sm-8">
              <h3 className="privacy-head-1">Privacy Policy</h3>

              <p className="privacy-txt">
                The terms "We" / "Us" / "Our"/”Company” individually and collectively refer to my inn.com & Encrobytes and the terms "You" /"Your" / "Yourself" refer to the users.</p>
              <p className="privacy-txt">
              my inn.com is owned and managed by Encrobytes Technologies Pvt. Ltd.
              </p>
              <p className="privacy-txt">This Privacy Policy applies to the services offered by my inn.com at my inn.com.encrobytes.com, its subdomains and all the products.</p>

              <p className="privacy-txt">Please read this Privacy Policy carefully by using the Website you indicate that you understand, agree and consent to this Privacy Policy. If you do not agree with the terms of this Privacy Policy, please do not use this website.</p>
              <p className="privacy-txt">By providing us your Information or by making use of the facilities provided by the Website, You hereby consent to the collection, storage, processing and transfer of any or all of Your Personal Information and Non-Personal Information by us as specified under this Privacy Policy. You further agree that such collection, use, storage and transfer of Your Information shall not cause any loss or wrongful gain to you or any other person.</p>
              <h4 className="privacy-head"><b>Why We Collect Data</b></h4>
              <p>To avail certain services on our Websites, users can provide certain information : - a) your name, b) email address, c) sex, d) age, e) PIN code, f) mobile number g) biometric information, h) password etc., and / or your occupation, interests, and the like. The Information as supplied by the users enables us to improve our sites and provide you the most user-friendly experience.</p>

              <p className="privacy-txt">All required information is service dependent and we may use the above said user information to, maintain, protect, and improve its services (including advertising services) and for developing new services.
              </p>
              <p className="privacy-txt">Such information will not be considered as sensitive if it is freely available and accessible in the public domain or is furnished under the Right to Information Act, 2005 or any other law for the time being in force.
              </p>
              <p className="privacy-txt">Any personal data collected will be used by us to contact you via phone, SMS or email for marketing and to deliver certain updates for services or information you have requested.
              </p>


              <h4 className="privacy-head"><b>Sharing Your Information</b></h4>
              <p className="privacy-txt">We shares the sensitive personal information to any third party without obtaining the prior consent of the user in the following limited circumstances:
              </p>
              <p className="privacy-txt">(a) When it is requested or required by law or by any court or governmental agency or authority to disclose, for the purpose of verification of identity, or for the prevention, detection, investigation including cyber incidents, or for prosecution and punishment of offences. These disclosures are made in good faith and belief that such disclosure is reasonably necessary for enforcing these Terms; for complying with the applicable laws and regulations.
              </p>
              <p className="privacy-txt">(b) We proposes to share such information within its group companies and officers and employees of such group companies for the purpose of processing personal information on its behalf. We also ensure that these recipients of such information agree to process such information based on our instructions and in compliance with this Privacy Policy and any other appropriate confidentiality and security measures.
              </p>
              <h4 className="privacy-head"><b>Cookies</b></h4>

              <p className="privacy-txt">
                To improve the responsiveness of the sites for our users, we may use "cookies", or similar electronic tools to collect information to assign each visitor a unique, random number as a User Identification (User ID) to understand the user's individual interests using the Identified Computer. Unless you voluntarily identify yourself (through registration, for example), we will have no way of knowing who you are, even if we assign a cookie to your computer. The only personal information a cookie can contain is information you supply (an example of this is when you ask for our Personalised Horoscope). A cookie cannot read data off your hard drive. Our advertisers may also assign their own cookies to your browser (if you click on their ads), a process that we do not control.

              </p>
              <h4 className="privacy-head"><b>Links To The Other Sites</b></h4>

              <p className="privacy-txt">Our policy discloses the privacy practices for our own web site only. Our site provides links to other websites also that are beyond our control. We shall in no way be responsible in way for your use of such sites.5.
              </p>

              <h4 className="privacy-head"><b>Information Security</b></h4>

              <p className="privacy-txt">We take appropriate security measures to protect against unauthorized access to or unauthorized alteration, disclosure or destruction of data. These include internal reviews of our data collection, storage and processing practices and security measures, including appropriate encryption and physical security measures to guard against unauthorized access to systems where we store personal data.
              </p>
              <p className="privacy-txt">All information gathered on our Website is securely stored within our controlled database. The database is stored on servers secured behind a firewall; access to the servers is password-protected and is strictly limited. However, as effective as our security measures are, no security system is impenetrable. We cannot guarantee the security of our database, nor can we guarantee that information you supply l not be intercepted while being transmitted to us over the Internet. And, of course, any information you include in a posting to the discussion areas is available to anyone with Internet access.
              </p>
              <p className="privacy-txt">However the internet is an ever evolving medium. We may change our Privacy Policy from time to time to incorporate necessary future changes. Of course, our use of any information we gather will always be consistent with the policy under which the information was collected, regardless of what the new policy may be.
              </p>
              <p className="privacy-txt"></p>

              <h4 className="privacy-head"><b>Complaints</b></h4>

              <p className="privacy-txt">Any complaints, abuse or concerns with regards to content and or comment or breach of these terms shall be immediately informed to ping@encrobytes.com .
              </p>


            </div>
            <div className="col-sm-2"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Component;
