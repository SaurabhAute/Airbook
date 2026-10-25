import React from 'react';
import './VisaRequirements.css';

const getVisaRules = (city) => {
  const lowerCity = (city || '').toLowerCase();
  
  // Base default rules for national/domestic (assuming US context for now, or just generic Domestic)
  const defaultDomestic = {
    title: 'Domestic Travel',
    visa: 'No visa required for domestic travel.',
    passport: 'Valid government-issued photo ID required.',
    vaccination: 'No specific vaccination requirements.',
    entry: 'Standard security screening.'
  };

  // Mock rules based on international cities
  const rules = {
    'london': {
      title: 'United Kingdom',
      visa: 'Visa may be required depending on your nationality. US/EU citizens can stay up to 6 months visa-free.',
      passport: 'Must be valid for the duration of your stay.',
      vaccination: 'No specific vaccination requirements.',
      entry: 'E-gates available for eligible passports.'
    },
    'tokyo': {
      title: 'Japan',
      visa: 'Visa-free entry for up to 90 days for many countries (including US/EU).',
      passport: 'Must be valid for the duration of your stay.',
      vaccination: 'No COVID-19 vaccination certificate required as of recent updates.',
      entry: 'Visit Japan Web registration recommended for faster customs.'
    },
    'dubai': {
      title: 'United Arab Emirates',
      visa: 'Visa on arrival for many nationalities (30 or 90 days).',
      passport: 'Must be valid for at least 6 months from the date of entry.',
      vaccination: 'No mandatory vaccinations.',
      entry: 'Smart gates available at Dubai International Airport.'
    },
    'paris': {
      title: 'France (Schengen Area)',
      visa: 'Schengen visa required for some nationalities. ETIAS required for visa-exempt visitors starting soon.',
      passport: 'Must be valid for at least 3 months beyond your planned date of departure from the Schengen area.',
      vaccination: 'No mandatory vaccinations.',
      entry: 'Standard Schengen entry rules apply.'
    },
    'frankfurt': {
      title: 'Germany (Schengen Area)',
      visa: 'Schengen visa required for some nationalities.',
      passport: 'Must be valid for at least 3 months beyond your planned date of departure.',
      vaccination: 'No mandatory vaccinations.',
      entry: 'Standard Schengen entry rules apply.'
    },
    'singapore': {
      title: 'Singapore',
      visa: 'Visa-free for most nationalities for 30 to 90 days.',
      passport: 'Must be valid for at least 6 months from the date of entry.',
      vaccination: 'Yellow fever certificate required if arriving from affected countries.',
      entry: 'SG Arrival Card must be submitted online within 3 days prior to arrival.'
    },
    'hong kong': {
      title: 'Hong Kong',
      visa: 'Visa-free entry for 7 to 180 days depending on nationality.',
      passport: 'Must be valid for at least 1 month beyond the date of your intended stay.',
      vaccination: 'No mandatory vaccinations.',
      entry: 'Standard immigration checks.'
    },
    'sydney': {
      title: 'Australia',
      visa: 'ETA (Electronic Travel Authority) or eVisitor required for most nationalities before travel.',
      passport: 'Must be valid for the duration of your stay.',
      vaccination: 'Yellow fever certificate required if arriving from affected countries.',
      entry: 'Strict biosecurity and customs rules apply (declare all food/plant items).'
    },
    'melbourne': {
      title: 'Australia',
      visa: 'ETA (Electronic Travel Authority) or eVisitor required for most nationalities before travel.',
      passport: 'Must be valid for the duration of your stay.',
      vaccination: 'Yellow fever certificate required if arriving from affected countries.',
      entry: 'Strict biosecurity and customs rules apply.'
    },
    'toronto': {
      title: 'Canada',
      visa: 'eTA (Electronic Travel Authorization) required for visa-exempt foreign nationals arriving by air.',
      passport: 'Must be valid for the duration of your stay.',
      vaccination: 'No specific vaccination requirements.',
      entry: 'ArriveCAN app optional for advance customs declaration.'
    },
    'vancouver': {
      title: 'Canada',
      visa: 'eTA (Electronic Travel Authorization) required for visa-exempt foreign nationals arriving by air.',
      passport: 'Must be valid for the duration of your stay.',
      vaccination: 'No specific vaccination requirements.',
      entry: 'ArriveCAN app optional.'
    },
    'seoul': {
      title: 'South Korea',
      visa: 'K-ETA required for visa-exempt nationalities before boarding.',
      passport: 'Must be valid for at least 6 months at the time of entry.',
      vaccination: 'No mandatory vaccinations.',
      entry: 'Q-Code registration recommended for faster health screening clearance.'
    }
  };

  // Check if international by looking up city, else return domestic
  if (rules[lowerCity]) {
    return rules[lowerCity];
  } else if (lowerCity.match(/new york|los angeles|chicago|miami|san francisco|seattle|las vegas|dallas|orlando|new delhi|mumbai|bengaluru/)) {
    return defaultDomestic;
  }
  
  // Fallback for unknown international destinations
  return {
    title: city || 'International Destination',
    visa: 'Please check with your local embassy for visa requirements.',
    passport: 'Usually must be valid for at least 6 months from entry.',
    vaccination: 'Check WHO or CDC guidelines for recommended vaccinations.',
    entry: 'Subject to local immigration laws.'
  };
};

const VisaRequirements = ({ destinationCity, flightType }) => {
  const rules = getVisaRules(destinationCity);

  return (
    <div className="visa-requirements-card">
      <div className="visa-header">
        <span className="visa-icon">🛂</span>
        <h3>Travel & Visa Requirements</h3>
      </div>
      <div className="visa-destination-badge">
        Destination: <strong>{rules.title}</strong>
      </div>
      
      <ul className="visa-list">
        <li>
          <div className="req-icon">📝</div>
          <div className="req-content">
            <span className="req-title">Visa Requirements</span>
            <span className="req-desc">{rules.visa}</span>
          </div>
        </li>
        <li>
          <div className="req-icon">🛂</div>
          <div className="req-content">
            <span className="req-title">Passport Validity</span>
            <span className="req-desc">{rules.passport}</span>
          </div>
        </li>
        <li>
          <div className="req-icon">💉</div>
          <div className="req-content">
            <span className="req-title">Vaccinations</span>
            <span className="req-desc">{rules.vaccination}</span>
          </div>
        </li>
        <li>
          <div className="req-icon">🛃</div>
          <div className="req-content">
            <span className="req-title">Entry Rules</span>
            <span className="req-desc">{rules.entry}</span>
          </div>
        </li>
      </ul>
      <div className="visa-disclaimer">
        ⚠️ Note: Travel requirements can change rapidly. Always verify with official government sources before your trip.
      </div>
    </div>
  );
};

export default VisaRequirements;
