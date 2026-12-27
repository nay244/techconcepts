import type { FigureId } from '../../art/scenes/types';
import type { DriverModule } from '../driver';
import { inBeats } from '../pace';
import { dhcpDriver } from './dhcp';
import { firewallDriver } from './firewall';
import { netMapDriver } from './net-map';
import { osiDriver } from './osi';
import { poolDriver } from './pool';
import { subnetDriver } from './subnet';
import { switchDriver } from './switch';

/** The driver for each scene figure. */
export const DRIVERS: Record<FigureId, DriverModule> = {
  dhcp: inBeats(dhcpDriver),
  subnet: inBeats(subnetDriver),
  firewall: inBeats(firewallDriver),
  'net-map': netMapDriver,
  osi: inBeats(osiDriver),
  switch: inBeats(switchDriver),
  pool: inBeats(poolDriver),
};
