import * as access from './access';
import * as artist from './artist';
import * as assistant from './assistant';
import * as brand from './brand';
import * as campaign from './campaign';
import * as checkin from './checkin';
import * as fan from './fan';
import * as fraud from './fraud';
import * as ideas from './ideas';
import * as journey from './journey';
import * as notify from './notify';
import * as org from './org';
import * as partners from './partners';
import * as quests from './quests';
import * as recap from './recap';
import * as reports from './reports';
import * as session from './session';
import * as signin from './signin';
import * as sim from './sim';
import * as ugc from './ugc';
import * as fanRecap from './ugc-recap';

/** Every slice; a slice reads another only through that slice's selectors. */
export const slices = { org, session, fan, checkin, campaign, brand, sim, fraud, recap, artist, quests, assistant, ugc, fanRecap, journey, access, partners, notify, signin, reports, ideas };

export type State = {
  org: org.OrgState;
  session: session.SessionState;
  fan: fan.FanState;
  checkin: checkin.CheckinState;
  campaign: campaign.CampaignState;
  brand: brand.BrandState;
  sim: sim.SimState;
  fraud: fraud.FraudState;
  recap: recap.RecapState;
  artist: artist.ArtistState;
  quests: quests.QuestsState;
  assistant: assistant.AssistantState;
  ugc: ugc.UgcState;
  fanRecap: fanRecap.FanRecapState;
  journey: journey.JourneyState;
  access: access.AccessState;
  partners: partners.PartnersState;
  notify: notify.NotifyState;
  signin: signin.SigninState;
  reports: reports.ReportsState;
  ideas: ideas.IdeasState;
};
