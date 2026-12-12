import * as brand from './brand';
import * as campaign from './campaign';
import * as checkin from './checkin';
import * as fan from './fan';
import * as org from './org';

/** Every slice; a slice reads another only through that slice's selectors. */
export const slices = { org, fan, checkin, campaign, brand };

export type State = {
  org: org.OrgState;
  fan: fan.FanState;
  checkin: checkin.CheckinState;
  campaign: campaign.CampaignState;
  brand: brand.BrandState;
};
