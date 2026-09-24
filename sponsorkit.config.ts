import {defineConfig, tierPresets } from 'sponsorkit'

export default defineConfig({
  tiers: [
    {
      title: 'Past Sponsors',
      monthlyDollars: -1,
      preset: tierPresets.xs,
    },
    {
      title: 'Backers',
      preset: tierPresets.small,
    },
    {
      title: 'Sponsors',
      monthlyDollars: 10,
      preset: tierPresets.base,
    },
    {
      title: 'Silver Sponsors',
      monthlyDollars: 30,
      preset: tierPresets.medium,
    },
    {
      title: 'Gold Sponsors',
      monthlyDollars: 50,
      preset: tierPresets.large,
    },
    {
      title: 'Platinum Sponsors',
      monthlyDollars: 100,
      preset: tierPresets.xl,
    },
  ],

  sponsorsAutoMerge: true,

  // Patreon can return a deleted or anonymous member without either display
  // name or login. SponsorKit needs one of them when rendering the badge.
  onSponsorsFetched: sponsors => sponsors.filter(({ sponsor }) =>
    Boolean(sponsor.name || sponsor.login),
  ),

  renders: [
    {
      name: 'sponsors',
      width: 800,
    },
    {
      name: 'sponsors.wide',
      width: 1000,
    },
    {
      renderer: 'circles',
      name: 'sponsors.circles',
      width: 1000,
      includePastSponsors: true,
    },
  ],
})
