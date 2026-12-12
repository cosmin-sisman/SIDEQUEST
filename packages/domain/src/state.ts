import * as artist from './artist';
import * as brand from './brand';
import * as campaign from './campaign';
import * as checkin from './checkin';
import * as fan from './fan';
import * as fraud from './fraud';
import * as org from './org';
import * as session from './session';
import * as sim from './sim';

/** Every slice; a slice reads another only through that slice's selectors. */
export const slices = { org, session, fan, checkin, campaign, brand, sim, fraud, artist };

export type State = {
  org: org.OrgState;
  session: session.SessionState;
  fan: fan.FanState;
  checkin: checkin.CheckinState;
  campaign: campaign.CampaignState;
  brand: brand.BrandState;
  sim: sim.SimState;
  fraud: fraud.FraudState;
  artist: artist.ArtistState;
};
