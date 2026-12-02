
import { OTP_LENGTH } from '../auth/otp';

export const labelCopy = {
  roleLabel: { farmer: 'Field user (farmer or extension worker)', researcher: 'Admin (researcher)' },
  roleShort: { farmer: 'Field user', researcher: 'Admin' },
  roleTag: { farmer: 'FIELD', researcher: 'ADMIN' },
  decisionLabels: { crop_choice: 'Crop Choice', crop_variety: 'Crop Variety', protect: 'Protect from Rain' },
  decisionDescriptions: {
    crop_choice: 'Compare two crops to find the better option given climate risk.',
    crop_variety: 'Compare two varieties of the same crop to see which pays off better.',
    protect: 'Decide if protecting your crop from rain is worth the extra cost.',
  },
  placeholders: {
    crop_choice: ['e.g. Rice IR64', 'e.g. Corn OPV'],
    crop_variety: ['e.g. NSIC Rc222', 'e.g. NSIC Rc160'],
    protect: ['e.g. Cover from Rain', 'e.g. Leave Uncovered'],
  },
  climates: ['Driest', 'Below Average', 'Average', 'Above Average', 'Wettest'],
  fieldLabels: { yield: 'Yield', cost: 'Cost', addCost: 'Additional Cost' },
};

export const errorCopy = {
  offline: 'Check your internet connection and try again.',
  permission: "You don't have permission to do this.",
  invalidCredentials: 'Incorrect email or password.',
  otpExpired: 'That code is wrong or has expired. Ask for a new code.',
  samePassword: 'Choose a password that is different from your old one.',
  rateLimit: 'Too many attempts. Please wait a few minutes and try again.',
  session: 'Your sign-in has expired. Log out, then sign in again.',
  disabled: 'This account has been disabled, so it can no longer sign in or sync. You can still use FarmAssist without signing in.',
  emailTaken: 'Another account already uses this email.',
  invalidEmail: 'That email address is not valid. Check it and try again.',
  weakPassword: 'That password is too weak. Use a longer one with letters and numbers.',
  emailNotConfirmed: 'Open the confirmation link we emailed you, then sign in.',
};

export const languageCopy = {
  label: 'Language',
  chooseHint: 'Choose your language',
};

// Shared controls used on many screens, including accessibility text read aloud by screen readers.
export const commonCopy = {
  close: 'Close',
  closeMenu: 'Close menu',
  loading: 'Loading',
  swipeToClose: 'Swipe down to close',
  tapToDismiss: 'Tap to dismiss',
  noMatches: 'No matches',
  noEmail: 'No email',
};

export const tabsCopy = {
  home: 'Home',
  history: 'History',
  profile: 'Profile',
};

export const validationCopy = {
  passwordRequired: 'Enter a password.',
  passwordTooShort: (min: number) => `Use at least ${min} characters.`,
  confirmRequired: 'Type the password again.',
  passwordMismatch: 'The passwords do not match.',
  nameRequired: 'Enter your name.',
  nameTooLong: (max: number) => `Keep your name under ${max} characters.`,
  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter a valid email, like juan@example.com.',
  usernameRequired: 'Enter a username.',
  usernameTooShort: (min: number) => `Use at least ${min} characters.`,
  usernameTooLong: (max: number) => `Keep it under ${max} characters.`,
  usernameInvalid: 'Use only letters, numbers, dots (.) and underscores (_).',
  registerNameRequired: 'Name is required',
  registerProvinceRequired: 'Province is required',
  registerCityRequired: 'City/municipality is required',
};

export const decisionTypeCopy = {
  title: 'What decision do\nyou want to make?',
  subtitle: 'Choose one. You can always come back.',
  continue: 'Continue',
};

export const namingCopy = {
  titleFor: (decisionLabel: string) => `Which two options\nare you comparing?`,
  subtitle: (decisionLabel: string) => `For ${decisionLabel}, give each option a short name.`,
  firstOption: 'First Option',
  secondOption: 'Second Option',
  helper: 'Followed by questions about yield, cost, and price for each option.',
  continue: 'Continue to Data Entry',
  continueDisabledHint: 'Fill in both names first',
  duplicateNames: 'Give each option a different name.',
  discardTitle: 'Discard this comparison?',
  discardBody: "The names you've entered won't be saved.",
  discardCancel: 'Keep editing',
  discardConfirm: 'Discard',
};

export const predefinedCopy = {
  useSaved: 'Use saved values',
  goOnline: 'Go online to use saved values',
  pickerTitle: 'Saved values',
  pickerSubtitle: 'Prepared by researchers from what farmers entered. You can still change them before continuing.',
  allProvinces: 'All provinces',
  empty: 'No saved values for this decision type yet.',
  loadError: "Couldn't load saved values. Check your connection.",
  retry: 'Retry',
  close: 'Close',
  loaded: (name: string) => `Loaded ${name}`,
  loadedBody: 'Yield, cost and price are filled in. Check them on the next steps.',
  loadedTag: 'Saved values loaded',
  removeLabel: 'Remove saved values',
  showSavedLabel: 'Saved values loaded. Show saved values',
  current: 'Loaded here',
  removed: 'Saved values removed',
  usedByFirst: 'Used for first option',
  usedBySecond: 'Used for second option',
};

export const dataEntryCopy = {
  stepContext: (optionName: string) => optionName,
  price: 'Selling price',
  priceUnit: 'per kilogram',
  scenariosHeading: 'FOR EACH CLIMATE SCENARIO',
  scenarioMeaning: [
    'The driest in 5 seasons',
    'Somewhat drier than usual',
    'A typical season',
    'Somewhat wetter than usual',
    'The wettest in 5 seasons',
  ],
  yield: 'Yield',
  cost: 'Cost',
  addCost: 'Additional cost',
  unitsNote: 'Yield in kg/ha · Costs in ₱/ha',
  filledCount: (n: number) => `${n} of 5 climate scenarios filled`,
  continueToOption: (nextName: string) => `Continue to ${nextName}`,
  continueToClimate: 'Continue to climate',
  scenariosSubtitle: 'Enter values for each climate scenario.',
  errorNumbersOnly: 'Enter numbers only.',
  errorPriceMustBePositive: 'Selling price must be greater than 0.',
};

export const climateCopy = {
  title: 'What kind of season\ndo you expect this year?',
  subtitle: 'Use the seasonal outlook (e.g. El Niño or La Niña) if you have one. If unsure, leave it at 33 / 34 / 33.',
  dryYears: 'Driest',
  dryYearsSub: 'Below-normal rainfall (El Niño)',
  averageYears: 'Average',
  averageYearsSub: 'Calculated automatically',
  donutHint: 'Drag the white handles, or use the buttons below.',
  wetYears: 'Wettest',
  wetYearsSub: 'Above-normal rainfall (La Niña)',
  offlineNote: 'Calculated right here on your phone. No internet needed.',
  decreaseDriest: 'Decrease driest',
  increaseDriest: 'Increase driest',
  decreaseWettest: 'Decrease wettest',
  increaseWettest: 'Increase wettest',
  submit: 'Calculate Now',
  errorOver100: 'Total cannot exceed 100%',
  errorNoAverage: 'Leave at least 1% for average years.',
};

// A saved decision with no recommended option (both options lose money) stores result = ''.
export const decisionResultLabel = (result: string) => result || 'Both options lose money';

// Joins words as "a", "a and b" or "a, b and c".
function joinList(items: string[]): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export const resultCopy = {
  bannerTitle: 'Analysis Result',
  newAnalysis: 'New Analysis',
  savingPill: 'Saving…',
  savedPill: 'Saved',
  notSavedPill: 'Not saved',
  answerEyebrow: 'Forecast result',
  verdict: (winner: string) => `${winner} is the\nbetter choice.`,
  perHectare: 'per hectare',
  heroNormalBetter: (name: string, amount: string) =>
    `In a normal year (no forecast), ${name} would earn ${amount} more per hectare than with your forecast.`,
  verdictDetail: (winner: string, loser: string) =>
    `Expected to earn more than ${loser} across this year's likely climate.`,
  earningsHeading: 'Expected earnings per hectare',
  earningsForecast: 'With your forecast',
  earningsNormal: 'Normal year (no forecast)',
  earningsSameAsNormal: 'Your forecast is a normal year',
  keepInMindHeading: (allWins: boolean) => (allWins ? 'Year by year' : 'Keep in mind'),
  keepInMindBody: (wins: string[], losses: string[], ties: string[], winner: string, loser: string) =>
    [
      wins.length > 0 && `${winner} earns more in ${joinList(wins)} years.`,
      losses.length > 0 && `In ${joinList(losses)} years, ${loser} does better.`,
      ties.length > 0 && `In ${joinList(ties)} years, both earn about the same.`,
    ].filter(Boolean).join(' '),
  yearNames: { dry: 'dry', average: 'average', wet: 'wet' },
  bothNegativeVerdict: 'Both options are\nexpected to lose money.',
  bothNegativeDetail: (a: string, b: string) =>
    `Neither ${a} nor ${b} is expected to make a profit across this year's likely climate.`,
  seeDetails: 'See details',
  fullBreakdown: 'See Decision Tree',
  hideBreakdown: 'Hide Decision Tree',
  recommendedTag: 'Recommended',
  normalYearHeading: 'Compared with a normal year',
  normalYearYourForecast: 'Your forecast',
  normalYearNormal: 'Normal year',
  normalYearLegend: { dry: 'Dry', average: 'Average', wet: 'Wet' },
  normalYearSame: 'Your forecast is the same as a normal year, so these results are what you would expect in any typical season.',
  normalYearBetter: (name: string, amount: string) => `This season looks better than a normal year for ${name}: about ${amount} more per hectare.`,
  normalYearWorse: (name: string, amount: string) => `This season looks worse than a normal year for ${name}: about ${amount} less per hectare.`,
  normalYearEven: (name: string) => `This season looks about the same as a normal year for ${name}.`,
  normalYearOtherPick: (name: string) => `In a normal year, ${name} would be the better choice.`,
  normalYearNoProfit: 'In a normal year, neither option would be expected to make a profit.',
  disclaimer: 'FarmAssist is a decision-support tool. The final decision is always yours.',
  newComparison: 'Go home',
  loading: 'Computing decision…',
  paramsError: "We couldn't load this decision. Please start a new analysis.",
  computeError: "We couldn't compute this decision. Please check your inputs and try again.",
  saveErrorBanner: 'This decision could not be saved locally.',
  retry: 'Retry',
  retrying: 'Retrying…',
  profitChartTitle: 'Profit by Decile Graph',
  profitChartDesc: (opt2: string, opt1: string) =>
    `Each dot is ${opt2}'s profit minus ${opt1}'s in one kind of climate state. Above ₱0, ${opt2} earns more. Below ₱0, ${opt1} earns more.`,
  profitChartXAxis: 'Climatology 1% (driest) to 100% (wettest)',
  profitChartYAxis: (opt2: string, opt1: string) => `Profit difference, ${opt2} − ${opt1} (₱ per hectare)`,
  profitChartBetter: (name: string) => `${name} earns more`,
  profitChartPoint: (pct: number) => `climatology ${pct}%`,
  profitChartA11yHint: 'Tap a point to see its exact value',
  showGraphs: 'See graphs',
  hideGraphs: 'Hide graphs',
  interpolationTitle: 'Profit at every rainfall rank',
  interpolationDesc: "Each line shows one option's profit from the driest season (left) to the wettest (right). The colored stripes mark the same rainfall ranges, from dry to wet.",
  interpolationYAxis: 'Profit (₱ per hectare)',
  interpolationA11yLabel: (caption: string, a: string, b: string) =>
  `${caption}. Profit of ${a} and ${b} at each rainfall rank.`,
  climateBarTitle: 'Climate forecast distribution',
  climateBarDesc:
    'Maps the driest, average, and wettest climate forecast probabilities onto a 100% scale, with each notch marking the center of its range.',
  climateBarCenter: 'Range center',
  climateBarA11yHint: 'Tap a color section to see its percentage and range',
};

export const treeCopy = {
  heading: 'Decision tree',
  subtitle: 'Chance of each kind of year × what the option earns in it, added up.',
  rootLabel: 'Your choice',
  expected: 'Expected',
  outcomes: { dry: 'Dry years', average: 'Average years', wet: 'Wet years' },
  notForecast: 'not forecast',
  conclusionBest: (name: string) => `Best choice: ${name}`,
  conclusionNone: 'Both options lose money',
  formulaHeading: 'How "Expected" is worked out',
};

export const decisionDetailCopy = {
  title: 'Saved decision',
  loadError: "We couldn't load this decision.",
  notFound: 'This decision no longer exists on this device.',
  incomplete: "This decision is missing its inputs, so it can't be shown again.",
  cannotRecompute: "This decision was saved with 0% average years, which the model can't calculate.",
  retry: 'Retry',
  back: 'Back to history',
};

export const homeCopy = {
  greeting: (name?: string) => (name ? `Hi, ${name}!` : 'Hi, Farmer!'),
  offlineLabel: 'Offline',
  headingBefore: 'What ',
  headingAccent: 'decision',
  headingAfter: ' do\nyou need today?',
  subtitle: "Pick a decision problem. We'll answer it using your climate data.",
  lastDecisionHeading: 'Last Decision',
  weatherPlaceholder: 'Weather data unavailable',
  loadErrorTitle: "Couldn't load your recent decision.",
  retry: 'Retry',
  updateTitle: (v: string) => `FarmAssist ${v} is available`,
  updateDownload: 'Download',
  updateDismiss: 'Dismiss update notice',
};

export const historyCopy = {
  title: 'History',
  subtitle: (n: number) => `${n} decision${n === 1 ? '' : 's'} · all on your device`,
  filterAll: 'All',
  sortLabel: 'Sort decisions',
  sortNewest: 'Newest',
  sortOldest: 'Oldest',
  emptyTitle: 'No decisions yet',
  emptySubtitle: 'Decisions you generate will show up here.',
  emptyCta: 'Make a Decision',
  errorTitle: "Couldn't load your history.",
  retry: 'Retry',
  notSent: 'Not yet synced',
  sent: 'Synced',
  deleteTitle: 'Delete this decision?',
  deleteLabel: 'Delete decision',
  deleteBody: (result: string) => `This removes "${result}" from your history. This can't be undone.`,
  deleteCancel: "No, keep it",
  deleteConfirm: 'Delete',
  deletedToast: 'Decision deleted',
  deleteFailedTitle: 'Could not delete',
  deleteFailedBody: 'Please try again.',
  openHint: 'Opens the full result and decision tree',
};

export const profileCopy = {
  statsDecisions: 'Decisions',
  statsPending: 'Pending',
  emailRow: 'Email',
  neverSynced: 'never',
  loadErrorTitle: "Couldn't load your stats.",
  loadErrorBody: 'Some information on this screen may be out of date.',
  retry: 'Retry',
  offlineTitle: 'No internet right now',
  lastSync: (lastSync: string) => `Last sync: ${lastSync}`,
  syncNow: 'Sync now',
  settingsLabel: 'Account settings',
  location: 'Location',
  syncErrorsTitle: "Couldn't finish syncing",
  syncErrorsBody: (count: number) =>
    `${count} change${count === 1 ? '' : 's'} failed to save to the cloud and won't be retried automatically. This usually means the same account or record already exists there.`,
  syncErrorDismiss: 'Dismiss',
  logOut: 'Log out',
  logoutConfirmTitle: 'Log out?',
  logoutConfirmBody: "You'll need to sign in again to sync decisions or access predefined inputs.",
  logoutCancel: 'Cancel',
  signedOutTitle: 'Welcome to FarmAssist',
  signedOutSubtitle: 'Sign in or create an account to sync your decisions and access more features.',
  signIn: 'Sign In',
  createAccount: 'Create Account',
  accountType: 'Account type',
  about: 'About FarmAssist',
  viewIntro: 'View introduction',
  editProfile: 'Edit profile',
  editTitle: 'Edit profile',
  editSubtitle: 'Update the name, username and email on your account.',
  nameLabel: 'NAME',
  namePlaceholder: 'Your full name',
  emailLabel: 'EMAIL',
  usernameLabel: 'USERNAME',
  usernameHint: 'You sign in with this. Use letters, numbers, dots or underscores.',
  emailOfflineHint: 'Connect to the internet to change your username or email.',
  emailConfirmHint: `We'll email a ${OTP_LENGTH}-digit code to confirm it. Your current email keeps working until then.`,
  codeTitle: 'Enter the code',
  codeBody: (email: string) => `We sent a ${OTP_LENGTH}-digit code to ${email}. Use the code from that email. Check your spam folder if it isn't there.`,
  codeNeedsCurrent: "Your email isn't changed yet: your current email also has to confirm it. Please contact an admin.",
  codeLabel: 'CODE',
  codeInvalid: `Enter the ${OTP_LENGTH}-digit code from the email.`,
  codeVerify: 'Confirm email',
  codeLater: 'Later',
  codeResend: 'Send a new code',
  codeResendIn: (s: number) => `Send a new code in ${s}s`,
  codeResent: 'New code sent',
  codeEditDetails: 'Change details instead',
  codeFailed: "That code didn't work. Check it, or send a new one.",
  emailVerified: 'Email updated',
  editCancel: 'Cancel',
  editSave: 'Save',
  editSaveFailed: "Couldn't save your profile. Please try again.",
  profileUpdated: 'Profile updated',
  emailConfirmTitle: 'Confirm your new email',
  emailConfirmBody: (email: string) => `Enter the code we sent to ${email} from Edit profile when you have it.`,
  pendingEmail: (email: string) => `Waiting for you to confirm ${email}`,
  noEmailHint: 'Add an email in Edit profile so you can reset a forgotten password yourself.',
};

export const onboardingCopy = {
  skip: 'Skip',
  next: 'Next',
  getStarted: 'Get started',
  done: 'Done',
  haveAccount: 'Already have an account?',
  signIn: 'Sign in',
  close: 'Close introduction',
  pageLabel: (page: number, total: number) => `Page ${page} of ${total}`,
  slides: [
    {
      key: 'welcome',
      title: 'Welcome to FarmAssist',
      body: 'Mobile-based Decision Support System for choosing crops, crop varieties, and rain protection.',
    },
    {
      key: 'compare',
      title: 'Compare two options',
      body: 'Which crop to plant, which variety to grow, or whether to protect your crop from rain. Enter the yield, cost, and price for each option, and FarmAssist recommends the one likely to earn more.',
    },
    {
      key: 'offline',
      title: 'Works without internet',
      body: 'Everything is calculated and saved right on your phone. You can use FarmAssist in the field with no signal.',
    },
    {
      key: 'sync',
      title: 'Sign in when you are ready',
      body: 'An account backs up your decisions to the cloud and lets you load saved values prepared by researchers. You can start without one.',
    },
  ],
} as const;

export const aboutCopy = {
  title: 'About',
  back: 'Back',
  appName: 'FarmAssist',
  tagline: 'Climate-smart decisions for Filipino farmers',
  version: (v: string) => `Version ${v}`,
  whatHeading: 'What it does',
  whatBody: 'FarmAssist helps farmers and extension workers choose between two farming options, such as which crop to plant, which variety to grow, or whether to protect a crop from rain. You enter the expected yields, prices, and costs, and the app recommends the option likely to earn more under the coming season\'s climate. It works fully offline, and your decisions sync to the cloud once you sign in. Admins manage accounts, prepare recommended values for each area, and review, map, and export the decisions farmers share, to study how climate information is used.',
  rcdaHeading: 'The RCDA model',
  rcdaBody: 'Recommendations come from Rapid Climate Decision Analysis (RCDA). It combines the seasonal rainfall forecast (the chance of a below-normal, near-normal, or above-normal season) with the profit of each option under dry, average, and wet conditions. It then compares the expected returns and shows the recommended option, the estimated profit difference, and a decision tree of possible outcomes. It is created from the prototype Rapid Climate Decision Analysis version 3.2 by Dr. Peter Hayman and Dr. Canesio Predo. FarmAssist supports decisions but does not make them: the final decision stays with the farmer, and every result is only as accurate as the data entered.',
  originHeading: 'Origin',
  originBody: 'This mobile application is developed through the collaborative project between the UPLB Interdisciplinary Studies Center for Integrated Natural Resources and Environment Management (UPLB-INREM) and the Institute of Computer Science (ICS) of the University of the Philippines Los Baños (UPLB).',
  creditsHeading: 'Project',
  credits: [
    { icon: 'school-outline', label: 'Institution', value: 'UPLB-INREM & UPLB-ICS' },
    { icon: 'person-outline', label: 'Developer', value: 'Clarence Manzanido\nUPLB BSCS Student' },
  ],
  contactHeading: 'Contact',
  contactLabel: 'Send feedback',
  contactEmail: 'camanzanido@up.edu.ph',
  footer: 'Made for farmers and extension workers.',
} as const;

export const authCopy = {
  brand: 'FarmAssist',
  loginSubtitle: 'Sign in to save your decisions to the cloud. You can also keep using the app without an account.',
  email: 'Email',
  loginLabel: 'Username or email',
  loginPlaceholder: 'juan.dc or you@email.com',
  loginRequired: 'Enter your username or email',
  password: 'Password',
  signIn: 'Sign in',
  signingIn: 'Signing in…',
  lockedButton: (time: string) => `Try again in ${time}`,
  lockedMessage: 'Too many incorrect attempts. For your security, sign-in is paused for a moment.',
  attemptsLeft: (n: number) => `${n} attempt${n === 1 ? '' : 's'} left before sign-in is paused.`,
  noAccount: "Don't have an account?",
  createOne: 'Create one',
  continueOffline: 'Continue without an account',
  registerTitle: 'Create your account',
  registerSubtitle: 'For field users: farmers and extension workers. Admin accounts are made by an existing FarmAssist admin.',
  registerAccountTitle: 'Set up your sign-in',
  registerAccountSubtitle: 'You will use your username and password to sign in.',
  sectionPersonal: 'Personal information',
  sectionAccount: 'Account information',
  next: 'Next',
  back: 'Back',
  close: 'Close',
  fullName: 'Full name',
  username: 'Username',
  usernamePlaceholder: 'e.g. juan.dc (you sign in with this)',
  emailOptional: 'Email (optional)',
  noEmailNote: "Without an email you can't reset a forgotten password yourself. Ask your researcher or extension worker to reset it.",
  cityLabel: 'City / Municipality',
  provinceLabel: 'Province',
  selectProvince: 'Select province',
  selectCity: 'Select city / municipality',
  confirmPassword: 'Confirm password',
  createAccount: 'Create account',
  creatingAccount: 'Creating account…',
  haveAccount: 'Already have an account?',
  signInInstead: 'Sign in',
};

export const forgotPasswordCopy = {
  link: 'Forgot password?',
  title: 'Reset your password',
  emailSubtitle: "Enter the email on your account. We'll send you a code to set a new password.",
  emailLabel: 'Email',
  noEmailNote: "No email on your account? Ask your researcher or extension worker to reset your password.",
  noEmailAccount: 'Enter the email you added to your account.',
  sendCode: 'Send code',
  sendFailed: "Couldn't send the code. Please try again.",
  sentBody: (email: string) => `If ${email} has an account, we sent it a code. Check your inbox and spam folder.`,
  resentTitle: 'Code sent again',
  codeLabel: 'Code from the email',
  codeInvalid: `Enter the ${OTP_LENGTH}-digit code from the email.`,
  codeWrong: "That code didn't work. Check it, or send a new one.",
  codeExpired: 'Your code expired. Send a new one.',
  checkingCode: 'Checking code…',
  passwordSubtitle: 'Code confirmed. Choose a new password.',
  newPasswordLabel: 'New password',
  confirmLabel: 'Confirm new password',
  resend: 'Send a new code',
  resendIn: (s: number) => `Send a new code in ${s}s`,
  savePassword: 'Save new password',
  resetFailed: "Couldn't reset your password. Please try again.",
  changeEmail: 'Use a different email',
  doneTitle: 'Password updated',
  doneBody: 'Sign in with your new password.',
};

export const changePasswordCopy = {
  row: 'Change password',
  title: 'Change password',
  subtitle: 'You need an internet connection to change your password.',
  currentLabel: 'CURRENT PASSWORD',
  newLabel: 'NEW PASSWORD',
  confirmLabel: 'CONFIRM NEW PASSWORD',
  currentRequired: 'Enter your current password.',
  currentWrong: 'Your current password is incorrect.',
  sameAsCurrent: 'Choose a password that is different from your current one.',
  signedOut: 'Please sign in again, then change your password.',
  failed: "Couldn't change your password. Please try again.",
  cancel: 'Cancel',
  save: 'Change password',
  doneTitle: 'Password changed',
  doneBody: 'Use your new password the next time you sign in.',
};

export const startupCopy = {
  starting: 'Starting FarmAssist…',
  slowTitle: 'This is taking longer than usual.',
  slowBody: 'Your saved decisions are safe. If this screen does not go away, close FarmAssist completely and open it again.',
  errorTitle: "FarmAssist couldn't start.",
  errorBody: 'Your saved decisions are safe. Close FarmAssist completely and open it again.',
};

export const claimCopy = {
  promptTitle: 'Add offline decisions to your account?',
  promptBody: (count: number) =>
    `${count} decision${count === 1 ? ' was' : 's were'} made on this phone without signing in. ` +
    'Add them to your account so they sync? Only do this if they are yours.',
  notNow: 'Not now',
  confirm: 'Add to my account',
  doneTitle: 'Decisions added',
  doneBody: (count: number) =>
    `${count} decision${count === 1 ? '' : 's'} will sync with your account.`,
  deferredTitle: "Couldn't add them yet",
  deferredBody:
    "Your account details haven't finished downloading. The decisions are safe on this phone, and we'll ask again next time you open FarmAssist.",
  errorTitle: "Couldn't add decisions",
  errorBody: "They are still safe on this phone. We'll ask again next time you open FarmAssist.",
};

export type GlossaryKey =
  | 'scenarios' | 'price' | 'yield' | 'cost' | 'addCost'
  | 'forecast' | 'normalYear'
  | 'expectedEarnings' | 'recommended' | 'bothLose' | 'decisionTree'
  | 'offline' | 'sync';

export const GLOSSARY: Record<GlossaryKey, { term: string; definition: string }> = {
  scenarios: {
    term: 'Climate scenarios',
    definition: 'The five kinds of season FarmAssist plans for: Driest, Below Average, Average, Above Average, and Wettest. They describe how much rain a season gets compared with what is usual for your area. Driest seasons often come with El Niño; Wettest with La Niña.\n\n'
      + 'Driest: the driest in 5 seasons.\n'
      + 'Below Average: drier than usual, but not the driest.\n'
      + 'Average: a typical season for your area.\n'
      + 'Above Average: wetter than usual, but not the wettest.\n'
      + 'Wettest: the wettest in 5 seasons.',
  },
  price: {
    term: 'Selling price',
    definition: 'How much you expect to sell one kilogram of the harvest for, in pesos.',
  },
  yield: {
    term: 'Yield (kg/ha)',
    definition: 'How many kilograms you expect to harvest from one hectare in that kind of season.',
  },
  cost: {
    term: 'Cost (₱/ha)',
    definition: 'Your usual cost to produce one hectare in that kind of season: seeds, fertilizer, labor, land preparation, and so on.',
  },
  addCost: {
    term: 'Additional cost (₱/ha)',
    definition: 'Extra cost that only comes with that kind of season, such as covering the crop from rain, replanting after a flood, or extra irrigation in a drought. Enter 0 if there is none.',
  },
  forecast: {
    term: 'Climate forecast (%)',
    definition: 'The chance that the coming season will be dry, average, or wet, for example from the PAGASA seasonal outlook or your extension worker. You set dry and wet; average is whatever is left so the three add up to 100%.',
  },
  normalYear: {
    term: 'Normal year (33 / 34 / 33)',
    definition: 'With no forecast, a dry, average, or wet season are about equally likely: 33%, 34%, and 33%. FarmAssist compares your forecast with this, so you can see if this season looks better or worse than usual.',
  },
  expectedEarnings: {
    term: 'Expected earnings',
    definition: 'The average profit per hectare, after costs, that an option is expected to make. Each kind of season counts according to how likely the forecast says it is.',
  },
  recommended: {
    term: 'Recommended option',
    definition: 'The option with the higher expected earnings. The amount shown under it is how much more per hectare it is expected to earn than the other option.',
  },
  bothLose: {
    term: 'Both options lose money',
    definition: 'Both options are expected to earn less than they cost under this forecast, so FarmAssist does not recommend either. Try checking your prices, costs, or other options.',
  },
  decisionTree: {
    term: 'Decision tree',
    definition: 'A picture of how the result is worked out. For each option it shows the chance of a dry, average, or wet season and what the option earns in it, then adds them up into the expected earnings.',
  },
  offline: {
    term: 'Offline',
    definition: 'FarmAssist works without internet. Every decision is calculated and saved on your phone.',
  },
  sync: {
    term: 'Sync',
    definition: 'When you are signed in and online, your saved decisions are uploaded to the cloud so they are kept safe and can help researchers. This happens automatically.',
  },
};

export const helpCopy = {
  title: 'How to use',
  back: 'Back',
  intro: 'FarmAssist compares two farming options and tells you which one is likely to earn more this season, based on the climate forecast.',
  stepsHeading: 'Step by step',
  steps: [
    { icon: 'apps-outline', title: 'Choose a decision', body: 'On Home, pick Crop Choice, Crop Variety, or Protect from Rain.' },
    { icon: 'create-outline', title: 'Name your two options', body: 'For example, two crops or two varieties. When signed in and online, you can load saved values for your area.' },
    { icon: 'calculator-outline', title: 'Enter the numbers', body: 'For each option, enter the selling price, then the yield, cost, and additional cost for each of the five climate scenarios.' },
    { icon: 'partly-sunny-outline', title: 'Set the forecast', body: 'Enter the chance of a dry and a wet season. If you have no forecast, leave it at 33 / 34 / 33.' },
    { icon: 'ribbon-outline', title: 'Read the result', body: 'See the better option, how much more it may earn per hectare, and how this season compares with a normal year. Tap "See full breakdown" for the decision tree. Every result is saved to History.' },
  ] as const,
  termsHeading: 'Terms used in the app',
  termsHint: 'Tap a term to see what it means.',
  openHelp: 'How to use FarmAssist',
  helpLabel: 'Help: how to use FarmAssist',
  termHelpLabel: (term: string) => `What does ${term} mean?`,
  sheetClose: 'Got it',
  learnHow: 'Learn how it works',
};

// Draft text for adviser and ethics review; bump TERMS_VERSION in src/utils/terms.ts when it changes.
export const termsCopy = {
  title: 'Terms & Privacy',
  back: 'Back',
  updated: (version: string) => `Last updated ${version}`,
  intro: 'Please read this before creating an account. In short: you can use FarmAssist offline without an account, and nothing leaves your phone until you sign in.',
  sections: [
    {
      heading: 'What FarmAssist is',
      body: 'FarmAssist is a research tool from UPLB-INREM and UPLB-ICS that helps you compare two farming options using the Rapid Climate Decision Analysis (RCDA) model. Its recommendations are estimates based on the numbers you enter and the seasonal forecast. They are not guarantees, and the final decision is always yours.',
    },
    {
      heading: 'Using the app without an account',
      body: 'Without an account, your decisions are saved only on this phone. They are not sent to anyone. If you later create an account, you can choose to back up those decisions.',
    },
    {
      heading: 'What we collect when you have an account',
      body: 'Your name, username, province and city or municipality, your email if you add one, and the decisions you make in the app (the options you compare, the yields, costs and prices you enter, the forecast you use, and the result).',
    },
    {
      heading: 'Why we collect it',
      body: 'To back up your decisions and keep them on all your devices, to let you load values prepared by researchers, and for research that studies how farmers use climate information. Research results are reported in summary form, never with your name.',
    },
    {
      heading: 'Who can see it',
      body: 'Only you and the FarmAssist research team (admin accounts) can see your account and decisions. We do not sell your data or share it with advertisers.',
    },
    {
      heading: 'How it is stored',
      body: 'Data is kept on your phone and on secure cloud servers (Supabase) used by the research project. Your password is never stored in readable form.',
    },
    {
      heading: 'Your rights',
      body: 'Under the Data Privacy Act of 2012 (Republic Act No. 10173), you can ask to see, correct, or delete your data, or withdraw your consent, at any time. Email us at the address below. Withdrawing consent closes your account, but the app keeps working offline.',
    },
    {
      heading: 'Your responsibilities',
      body: 'Keep your password private, enter information that is true to the best of your knowledge, and do not use the app to harm others.',
    },
    {
      heading: 'Changes',
      body: 'If these terms change, the app will show them again and ask you to agree before you continue.',
    },
  ],
  contactHeading: 'Contact',
  contactEmail: 'camanzanido@up.edu.ph',
  agreeLabel: 'I agree to the',
  agreeLink: 'Terms & Privacy',
  agreeRequired: 'Please agree to the Terms & Privacy to create an account.',
  gateTitle: 'Terms & Privacy',
  gateBody: 'Before you continue, please read and agree to how FarmAssist uses your account information.',
  gateRead: 'Read Terms & Privacy',
  gateAccept: 'I agree',
  gateLogOut: 'Log out',
  gateFailed: "Couldn't save your answer. Please try again.",
  profileRow: 'Terms & Privacy',
} as const;
