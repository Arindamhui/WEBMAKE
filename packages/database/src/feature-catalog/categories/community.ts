import { defineModule } from '../builder';

/** Community features overlap with communication; this category groups membership and engagement modules. */
export const communityModules = [
  defineModule({
    moduleKey: 'user-groups',
    name: 'User Groups & Communities',
    description: 'Private and public groups with member roles and group-specific content.',
    category: 'community',
    subcategory: 'groups',
    tags: ['groups', 'communities', 'members'],
    price: 59,
    dependencies: ['authentication'],
    sortOrder: 1,
    businessLogic: {
      summary: 'Users create or join groups with role-based permissions within group.',
      rules: ['Public/private/invite-only groups', 'Owner/admin/member roles', 'Group feed and discussions'],
    },
    frontendComponents: [
      { name: 'GroupList', path: 'frontend/groups/GroupList.tsx', description: 'Discover groups' },
      { name: 'GroupPage', path: 'frontend/groups/GroupPage.tsx', description: 'Group home with feed' },
    ],
    backendServices: [{ name: 'GroupsService', path: 'backend/groups/groups.service.ts', description: 'Group CRUD and membership' }],
    databaseTables: [
      { name: 'groups', description: 'Community groups', fields: ['name', 'slug', 'visibility', 'ownerId'] },
      { name: 'group_members', description: 'Membership', fields: ['groupId', 'userId', 'role', 'joinedAt'] },
    ],
    apis: [
      { method: 'GET', path: '/api/v1/groups', description: 'List groups', auth: true },
      { method: 'POST', path: '/api/v1/groups/:id/join', description: 'Join group', auth: true },
    ],
    implementation: { techStack: ['NestJS'], notes: [] },
  }),
  defineModule({
    moduleKey: 'polls-surveys',
    name: 'Polls & Surveys',
    description: 'Create polls and multi-question surveys with result analytics.',
    category: 'community',
    subcategory: 'engagement',
    tags: ['polls', 'surveys', 'feedback'],
    price: 29,
    dependencies: ['authentication'],
    sortOrder: 2,
    businessLogic: {
      summary: 'Embed polls in posts/pages; collect survey responses with analytics.',
      rules: ['One vote per user per poll', 'Anonymous surveys optional', 'Results visible after voting or always'],
    },
    frontendComponents: [
      { name: 'PollWidget', path: 'frontend/polls/PollWidget.tsx', description: 'Interactive poll' },
      { name: 'SurveyBuilder', path: 'frontend/polls/SurveyBuilder.tsx', description: 'Create surveys' },
    ],
    backendServices: [{ name: 'PollsService', path: 'backend/polls/polls.service.ts', description: 'Poll/survey CRUD' }],
    databaseTables: [
      { name: 'polls', description: 'Poll definitions', fields: ['question', 'options', 'expiresAt'] },
      { name: 'poll_votes', description: 'Vote records', fields: ['pollId', 'userId', 'optionId'] },
    ],
    apis: [{ method: 'POST', path: '/api/v1/polls/:id/vote', description: 'Cast vote', auth: true }],
    implementation: { techStack: ['NestJS', 'Recharts'], notes: [] },
  }),
  defineModule({
    moduleKey: 'gamification',
    name: 'Gamification & Badges',
    description: 'Points, badges, leaderboards, and achievement system.',
    category: 'community',
    subcategory: 'engagement',
    tags: ['gamification', 'badges', 'leaderboard'],
    price: 49,
    dependencies: ['authentication'],
    sortOrder: 3,
    businessLogic: {
      summary: 'Award points and badges for user actions to drive engagement.',
      rules: ['Configurable point values per action', 'Badge unlock conditions', 'Leaderboard resets weekly/monthly optional'],
    },
    frontendComponents: [
      { name: 'BadgeDisplay', path: 'frontend/gamification/BadgeDisplay.tsx', description: 'User badge showcase' },
      { name: 'Leaderboard', path: 'frontend/gamification/Leaderboard.tsx', description: 'Top users ranking' },
    ],
    backendServices: [{ name: 'GamificationService', path: 'backend/gamification/gamification.service.ts', description: 'Points and badges' }],
    databaseTables: [
      { name: 'user_points', description: 'Point balances', fields: ['userId', 'points', 'level'] },
      { name: 'badges', description: 'Badge definitions', fields: ['name', 'icon', 'criteria'] },
      { name: 'user_badges', description: 'Earned badges', fields: ['userId', 'badgeId', 'earnedAt'] },
    ],
    apis: [{ method: 'GET', path: '/api/v1/gamification/leaderboard', description: 'Get leaderboard', auth: false }],
    implementation: { techStack: ['NestJS'], notes: ['Integrates with forums, LMS, social'] },
  }),
  defineModule({
    moduleKey: 'referral-program',
    name: 'Referral Program',
    description: 'Refer-a-friend with tracking links and reward distribution.',
    category: 'community',
    subcategory: 'growth',
    tags: ['referral', 'affiliate', 'growth'],
    price: 49,
    dependencies: ['authentication', 'loyalty-points'],
    sortOrder: 4,
    businessLogic: {
      summary: 'Users share referral links; both parties earn rewards on conversion.',
      rules: ['Unique referral code per user', 'Reward on first purchase/signup', 'Fraud detection on self-referrals'],
    },
    frontendComponents: [{ name: 'ReferralDashboard', path: 'frontend/referral/ReferralDashboard.tsx', description: 'Share link and track referrals' }],
    backendServices: [{ name: 'ReferralService', path: 'backend/referral/referral.service.ts', description: 'Tracking and rewards' }],
    databaseTables: [
      { name: 'referrals', description: 'Referral tracking', fields: ['referrerId', 'referredId', 'code', 'status', 'rewardedAt'] },
    ],
    apis: [{ method: 'GET', path: '/api/v1/referral/stats', description: 'Referral statistics', auth: true }],
    implementation: { techStack: ['NestJS'], notes: [] },
  }),
];
