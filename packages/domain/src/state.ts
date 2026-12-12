import * as artist from './artist';
import * as brand from './brand';
import * as campaign from './campaign';
import * as checkin from './checkin';
import * as fan from './fan';
import * as fraud from './fraud';
import * as org from './org';
import * as quests from './quests';
import * as recap from './recap';
import * as session from './session';
import * as sim from './sim';
import * as ugc from './ugc';
import * as fanRecap from './ugc-recap';

/** Every slice; a slice reads another only through that slice's selectors. */
export const slices = { org, session, fan, checkin, campaign, brand, sim, fraud, recap, artist, quests, ugc, fanRecap };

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
  ugc: ugc.UgcState;
  fanRecap: fanRecap.FanRecapState;
};
