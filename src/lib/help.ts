type HelpLink = { label: string; href: string };
type HelpStep = { title: string; body: string; example?: string; tip?: string; link?: HelpLink };
type HelpGroup = "Get oriented" | "Sell directly" | "Sell in a market" | "Launch and operate a marketplace" | "Developers and AI agents";

type HelpGuide = {
  slug: string;
  group: HelpGroup;
  title: string;
  description: string;
  flow?: [string, string][];
  before: string;
  steps: HelpStep[];
  next: HelpLink[];
};

export const helpGroups: HelpGroup[] = [
  "Get oriented", "Sell directly", "Sell in a market", "Launch and operate a marketplace", "Developers and AI agents",
];

export const helpPath = (slug: string) => `/help/${slug}/`;

const guide = (label: string, slug: string) => ({ label, href: helpPath(slug) });
const checkout = { label: "Checkout API and signed events", href: "https://app.shoptype.com/checkout-guide.md" };
const launch = { label: "Apply to launch a market", href: "/#launch" };
const developer = guide("Developer quickstart", "developer-quickstart");
const app = { label: "Open Shoptype", href: "https://app.shoptype.com/" };
const protocol = { label: "Read the Shoptype Protocol", href: "https://app.shoptype.com/shoptype-protocol.md" };
const mcp = { label: "Read the full MCP guide", href: "https://app.shoptype.com/mcp-guide.md" };

export const helpGuides: HelpGuide[] = [
  {
    slug: "start-here",
    group: "Get oriented",
    title: "Choose how to use Shoptype",
    description: "Find the right path for your business, product, or market.",
    before: "Start with where people will buy. Shoptype can host your first sale, bring your products into a marketplace, or help you run a marketplace of your own.",
    steps: [
      {
        title: "Sell directly with a checkout link",
        body: "You can start without a store or a market membership. Choose Shoptype Checkout if you want to share a link for a service, digital good, or physical product. Shoptype hosts the product page, cart, checkout, and order status. You receive payments through your connected Stripe account and fulfill the orders.",
        link: guide("Set up Shoptype Checkout", "set-up-checkout"),
      },
      {
        title: "Sell through a market",
        body: "Apply to a participating market or accept its invitation. If your product already has a delivery API, use the Bridge to link the market’s orders to that API. If you fulfill orders yourself, you can bring a Shoptype catalog into a compatible market.",
        link: guide("Connect a product with the Bridge", "connect-a-product"),
      },
      {
        title: "Connect a market you own",
        body: "A market is where people or authorized AI agents discover and buy products. In Manage Markets, owners can connect their market, review sellers, and approve each integration for testing and launch.",
        link: guide("Connect and run a market", "run-a-market"),
      },
      {
        title: "Launch a new marketplace",
        body: "Bring an idea, such as a market for design tools. Apply to work with the Shoptype team on the buyer experience, seller onboarding and first live order.",
        link: guide("Plan a marketplace launch", "launch-a-market"),
      },
      {
        title: "Check which business and market you’re working in",
        body: "Shoptype uses Intergraph, a shared sign-in service, to identify you and check which markets you can manage. A business profile represents the seller business you’re working for. A seller seat is your permission to sell in a particular market. Market ownership gives you operator access. Check the email in the header and the selected business profile or market before making changes.",
        tip: "If an invitation or workspace is missing, check that you signed in with the invited email or the account that owns the market.",
      },
    ],
    next: [guide("Set up Shoptype Checkout", "set-up-checkout"), guide("Sell a hosted catalog in a market", "sell-a-catalog"), app],
  },
  {
    slug: "set-up-checkout",
    group: "Sell directly",
    title: "Set up Shoptype Checkout",
    description: "Create a product, connect Stripe, and test a checkout link you can share.",
    before: "Have a business name, a product description and USD price, and access to the seller’s Stripe account. Use a Shoptype workspace marked test mode and a Stripe Sandbox account for practice.",
    steps: [
      {
        title: "Select your business in Sell",
        body: "Open Sell and choose your existing Business profile. If the business is new to Shoptype, create a business profile. Use Add another business profile when you need a separate business.",
        link: app,
      },
      {
        title: "Connect the seller’s Stripe account",
        body: "Open Payments, check the workspace mode, and choose Connect Stripe. In Stripe, authorize the seller account that should receive the payments. Return to Shoptype and check for Payment account connected.",
        tip: "Use a Sandbox connection in test mode and the seller’s live account in live mode. If a connection attempt expires, start again in Payments.",
      },
      {
        title: "Create and publish a product",
        body: "In Products, choose Add product. Enter the name, description, product type, and price. For a physical good, enter the countries you ship to and a flat shipping fee. For a service or digital good, choose one-time billing or follow the subscription guide for recurring billing. Choose Save product, check the saved price, then Publish checkout link. Use Open shareable product page to check and copy the link. Unpublish checkout link takes it out of sale.",
        tip: "If publishing is unavailable, confirm the selected business is connected to Stripe in Payments.",
      },
      {
        title: "Test payment and delivery, then repeat in live mode",
        body: "Open the test link as a buyer. Add one or more products from the same seller, review the total, and pay using a Stripe Sandbox test card. Check the buyer’s order status, then open Sell → Orders and verify the payment and fulfillment controls. When ready for real sales, connect live Stripe and publish the link in the live workspace.",
        tip: "Share the live product link with real customers. Before sending it out, confirm the public product details, shipping terms, and the account receiving payment.",
      },
    ],
    next: [guide("Embed checkout", "embed-checkout"), guide("Sell subscriptions", "subscriptions"), guide("Manage orders and refunds", "manage-orders"), guide("See the buyer journey", "buy-through-checkout")],
  },
  {
    slug: "embed-checkout",
    group: "Sell directly",
    title: "Embed checkout on your website",
    description: "Add a Buy button, a product card, or a pricing table to your own site.",
    before: "Every business using Shoptype Checkout can embed it. You need a published service or digital good, access to your DNS settings, and a page where you can paste a script.",
    steps: [
      {
        title: "Verify your website",
        body: "In Sell → Products, open Embed checkout. Enter your website’s HTTPS address and select Add website. Copy the challenge into the DNS TXT record shown for your domain. Select Verify website once the record is available.",
        tip: "If verification fails, check the exact hostname, including www or any subdomain. Allow time for DNS to update. Verify your webhook site too if it uses a different origin.",
      },
      {
        title: "Choose your offer and copy the code",
        body: "Choose Buy button or Product card for a single offer, or Pricing table to compare several offers. Select the products to display. Preview your offer, select Copy embed code, then paste it on your website. Buyers choose one item and pay in an inline form. Use the hosted cart for shipping or multi-item purchases.",
      },
      {
        title: "Connect signed-in accounts if needed",
        body: "For manual delivery, fulfill paid orders in Sell → Orders. To grant access automatically, choose Require sign-in through my app and have your developer set up the server connection. Test a purchase in Sandbox and check that the correct account receives access once.",
        link: developer,
      },
      {
        title: "Check the purchase on your site",
        body: "Load the page without query parameters. Confirm the price before paying in a test workspace. Check the website shown in Orders. If checkout fails to load, check your site’s script, frame and connection policies against the integration guide.",
        link: checkout,
      },
    ],
    next: [guide("Manage orders and refunds", "manage-orders"), guide("Sell subscriptions", "subscriptions")],
  },
  {
    slug: "subscriptions",
    group: "Sell directly",
    title: "Sell monthly or annual subscriptions",
    description: "Set up automatic renewals and give buyers a way to manage billing.",
    before: "Every business using Shoptype Checkout can offer subscriptions for services and digital goods. Connect the seller’s Stripe account and configure Stripe’s customer portal for invoices, payment updates, and end-of-period cancellation.",
    steps: [
      {
        title: "Save the billing portal link",
        body: "Open Sell → Subscriptions and save the Stripe portal login link for the current account and mode. Buyers can use Manage billing after checkout. Share the portal login link with buyers who need to return later.",
      },
      {
        title: "Publish one plan per product",
        body: "Under Products, add a new service or digital good. Select Monthly or Annual under Billing, enter the USD price per period and publish. Share the product page or embed it on a verified website. Each subscription checks out separately.",
      },
      {
        title: "Offer a credit pack alongside a monthly plan",
        body: "For example, publish 100 AI credits for $5 as a one-time digital good and a Pro service for $20 per month. Display both in a pricing table. Your app credits the pack once or enables Pro through the paid period, depending on which offer the buyer chooses.",
        link: developer,
      },
      {
        title: "Track renewals and access",
        body: "Review payment status, invoices and the paid-through date in Subscriptions. Grant access through the paid period. A failed renewal adds no time. Restore access after a successful payment. For a scheduled cancellation, keep access until the paid-through date. If the buyer reactivates before then, refresh subscriptions and check that the scheduled end has cleared. Reactivation alone adds no extra paid time.",
        tip: "Editing the price affects future subscribers. Unpublishing stops new sales. Manage existing subscriptions separately.",
      },
    ],
    next: [guide("Embed checkout", "embed-checkout"), guide("Manage orders and refunds", "manage-orders")],
  },
  {
    slug: "manage-orders",
    group: "Sell directly",
    title: "Manage orders and refunds",
    description: "Find a paid order, record delivery, and reconcile payment changes from Stripe.",
    before: "Select the business profile that sold the product. Have the order reference and access to that seller’s connected Stripe account.",
    steps: [
      {
        title: "Find the order and confirm payment",
        body: "In Sell → Orders, choose Refresh orders if needed and expand the order. Check the items, totals, and payment status before fulfilling. Verify a missing or uncertain payment in the connected Stripe account before taking another payment.",
      },
      {
        title: "Record delivery or shipment",
        body: "Record delivery for each completed service or digital good. Enter one tracking number for the physical shipment. A mixed order can show partial fulfillment while other items still need delivery.",
        tip: "For an order from a connected market, check for market confirmation after marking it delivered. Confirmation can arrive after Shoptype records your update.",
      },
      {
        title: "Handle a refund or dispute in Stripe",
        body: "Find the payment in the seller’s connected Stripe account. Use Stripe to issue a full or partial refund under the applicable sales terms, or respond to a dispute. Refresh Orders in Shoptype to see the updated payment status. Check the related invoice for a recurring payment and apply your own policy to any access or credits already delivered.",
        tip: "If Stripe shows the refund or dispute but the order hasn’t updated, record the order and Stripe payment references and contact Shoptype support. A refund and a delivery update are separate events.",
      },
    ],
    next: [guide("Set up Shoptype Checkout", "set-up-checkout"), guide("Sell a hosted catalog in a market", "sell-a-catalog")],
  },
  {
    slug: "buy-through-checkout",
    group: "Sell directly",
    title: "Buy through Shoptype Checkout",
    description: "Add items to your cart, review what you’ll pay, and check your order.",
    before: "Open the seller’s product link. Some embedded offers require you to sign in on the seller’s website.",
    steps: [
      {
        title: "Choose items from one seller",
        body: "On a product page, use Buy now for a single item or Add to cart to combine items from the same seller. Choose View cart to review quantities. If you add an item from a different seller, Shoptype asks whether to keep the current cart or replace it.",
      },
      {
        title: "Review shipping and the total",
        body: "For physical goods, choose an eligible destination. The cart can ship to countries supported by every physical item and uses the highest applicable flat shipping fee. Review the quote again if quantities, prices, or shipping change.",
      },
      {
        title: "Buy a subscription separately",
        body: "Check the amount and renewal interval on the product page. Subscribe separately from your cart. After payment, use Manage billing to open the seller’s billing portal. For guest purchases use the checkout email. If you cancel at period end, check the date your access ends.",
      },
      {
        title: "Pay and check order status",
        body: "Continue to Stripe Checkout. After payment, keep the order status link and check the seller, items, payment status, and delivery information. If confirmation is delayed, reopen that link before attempting payment again.",
        tip: "For delivery, returns, or a refund request, contact the seller and provide the order reference.",
      },
    ],
    next: [guide("Choose how to use Shoptype", "start-here")],
  },
  {
    slug: "connect-a-product",
    group: "Sell in a market",
    title: "Connect an existing product with the Bridge",
    description: "Use Shoptype to turn a market purchase into a delivery action in your product.",
    before: "You need a business profile, a market that supports Shoptype Protocol, and a product API that can carry out delivery. Have your API documentation and separate test credentials ready. Your market may require seller agreements and commercial terms.",
    steps: [
      {
        title: "Get seller access in the market",
        body: "Use the market directory to apply or accept the market operator’s invitation with the invited email. Approval records a decision. The market must also grant you a seller role. A coseller role alone doesn’t grant seller access. After setup, open the seller workspace for the market and confirm the business and seller seat.",
      },
      {
        title: "Connect payments and the product API",
        body: "Check Payments for the market’s payment setup and follow its connection flow. Register the product API connection using its secure credential field and bind it to your seller integration. Use separate test and live product endpoints and credentials. In the workspace, authorize background operations for the integration when you’re ready for Shoptype to deliver orders.",
      },
      {
        title: "Set up products and delivery",
        body: "In Products, enter the items and price references agreed with the market. In Delivery setup, map purchase events to the API calls that grant access, deliver credits, or perform the seller’s fulfillment action. Configure other applicable events, such as refunds or disputes. If the product requires an existing verified account, configure a recipient check before payment. Save the configuration as a revision.",
      },
      {
        title: "Prove the integration in Sandbox",
        body: "Open Test & launch. Have the operator enable test purchases, publish the test catalog, and make a Stripe Sandbox purchase. Check Activity for payment, product delivery, and market acknowledgment. Test the applicable lifecycle events and replay checks for that revision before requesting certification.",
        tip: "A connected payment account may still be missing payment events. Check the market or Stripe for the existing payment first. If delivery has an unknown outcome, investigate before retrying so the buyer receives the product once.",
      },
      {
        title: "Hand off to the operator for production activation",
        body: "Verify live payment readiness, valid background authorization, and the market’s commercial approvals. Where separate product environments are configured, verify both sources, pair them, and have the operator promote the matching test evidence. The operator can activate the approved live revision after its checks pass.",
        tip: "Recurring products need their own lifecycle tests. Ask the operator to inspect source-change impact before changing credentials or test evidence used by a live integration.",
      },
    ],
    next: [guide("Connect and run a market", "run-a-market"), guide("Use a coding agent", "use-a-coding-agent"), protocol],
  },
  {
    slug: "sell-a-catalog",
    group: "Sell in a market",
    title: "Sell a Shoptype catalog in a market",
    description: "List a hosted product through a market and fulfill orders from your existing business workspace.",
    before: "Set up a Shoptype business profile and hosted product. Get an approved seller seat in a compatible market and confirm the market’s payment and product requirements.",
    steps: [
      {
        title: "Create and bind the hosted catalog connection",
        body: "Select your business in Sell. Under Markets, choose Create hosted catalog connection. Open your market seller workspace and bind the Hosted catalog connection to your seller integration.",
      },
      {
        title: "Set the market price and save a revision",
        body: "Create the price through the market’s price tool if it supports that operation. Otherwise use the price reference from the seller’s Stripe account for that market and environment. In Sell → Markets, use Load hosted market integrations, select the integration and product, enter the market price reference, and choose Save market revision.",
        tip: "This catalog connection supports one-time services and digital goods. Sell subscriptions and physical goods through standalone checkout.",
      },
      {
        title: "Test a market order and report delivery",
        body: "Follow the Bridge testing steps with the market operator. Make a Sandbox purchase, find the order in Sell → Orders, and mark it delivered. Confirm the market acknowledges fulfillment. After certification, have the operator activate the approved production configuration.",
      },
    ],
    next: [guide("Connect an existing product with the Bridge", "connect-a-product"), guide("Manage orders and refunds", "manage-orders")],
  },
  {
    slug: "launch-a-market",
    group: "Launch and operate a marketplace",
    title: "Launch a new agentic marketplace",
    description: "Bring your community, choose your first sellers and work with Shoptype to launch a market where people and authorized AI agents can buy.",
    before: "This is a guided launch with the Shoptype team. You can apply with an idea before you have a working market. The application starts a conversation. Creating a directory entry is a later step for an existing market.",
    flow: [["Operator", "Sets market rules"], ["Shoptype", "Connects sellers"], ["Sellers", "Publish offers"], ["Buyers & agents", "Choose and buy"]],
    steps: [
      {
        title: "Start with a buyer and a need",
        body: "For example, a design community could help studios find image tools and buy generation credits. Choose one purchase to make easy and decide which actions an AI agent may take with a buyer’s permission.",
      },
      {
        title: "Choose your first sellers",
        body: "Invite a small group with complementary offers. Ask for one product, its price, a delivery method and a support contact from each. A seller can deliver manually or connect an existing product API.",
      },
      {
        title: "Name the operator and agree on the rules",
        body: "Identify the person or entity operating the market. Set seller eligibility, commission terms, payment responsibilities, delivery expectations and who handles refunds and disputes.",
      },
      {
        title: "Apply for a guided launch",
        body: "Share your audience, initial offers and what you need help building. Include any existing website or market software so the team can plan the work with you.",
        link: launch,
      },
      {
        title: "Prepare the market and buyer experience",
        body: "Work with the launch team to arrange hosting, register ownership through Intergraph and connect a compatible market server. Plan the path from finding an offer to seeing a receipt, delivery status and support options.",
      },
      {
        title: "Connect your market and invite sellers",
        body: "Once the market appears in your account, connect it in Settings. Invite the first sellers, review applications and check each seller’s role, accepted terms, payments and product setup.",
        link: guide("Connect and run an existing market", "run-a-market"),
      },
      {
        title: "Rehearse the sale and open for business",
        body: "Use an isolated test market to buy, confirm delivery, replay an event and test a refund. Check the evidence before activating the approved live integration. Have the seller publish the offer and follow the first real order from payment through delivery and market acknowledgment.",
      },
    ],
    next: [launch, guide("Connect a seller’s product", "connect-a-product"), protocol],
  },
  {
    slug: "run-a-market",
    group: "Launch and operate a marketplace",
    title: "Connect and run an existing market",
    description: "Bring sellers into your market and take each integration from application to activation.",
    before: "For an existing market, sign in as its owner and confirm that its backend supports Shoptype Protocol. If you’re starting a new market, use the guided launch application.",
    steps: [
      {
        title: "Connect your market server",
        body: "In Manage Markets, select your market and open Settings. Expand the market server connection section and enter the server’s public address so Shoptype can verify the supported protocol and your access. If prompted, create the market directory entry in Settings. This controls how sellers find your existing market.",
        link: guide("Starting from scratch? Launch a marketplace", "launch-a-market"),
      },
      {
        title: "Open applications or invite sellers",
        body: "In Settings, use List and accept applications to show the market in the seller directory. You can pause applications or unlist the market. Use Create invitation for a specific seller. The seller sees it in Shoptype when they sign in with that verified email.",
        tip: "Send the seller your own instructions to sign in. Shoptype invitations appear in the app.",
      },
      {
        title: "Review the application and set up the seller",
        body: "Open Seller applications and review the business. Approve or reject the application, then finish seller account setup where the market supports it. Confirm market-specific agreements, commission, and accepted commercial terms before launch.",
      },
      {
        title: "Test, certify, and activate",
        body: "In Integrations, confirm payment readiness and background authorization. Enable test purchases in the test market so the seller can publish its test catalog. Review payment, fulfillment, lifecycle and replay evidence for the exact revision. Promote matching test evidence as required, then activate the approved production revision.",
      },
      {
        title: "Monitor activity or pause new sales",
        body: "Use Activity and the integration workspace to trace checkout, payment, delivery, and market acknowledgment. Retry only work the platform identifies as safe to retry. Reconcile unknown outcomes with the seller and payment provider. Pause an integration to stop new purchases while preserving existing order work.",
      },
    ],
    next: [guide("Connect an existing product with the Bridge", "connect-a-product"), protocol],
  },
  {
    slug: "developer-quickstart",
    group: "Developers and AI agents",
    title: "Developer quickstart",
    description: "Choose a checkout link, embed a pricing table, automate SaaS access, connect a market or work with a coding agent.",
    before: "For a direct sale, select your business in Sell, connect Stripe and publish a product. For a market sale, confirm your seller access with the operator. Use a test environment and matching Sandbox account for practice.",
    flow: [["Your website", "Starts checkout"], ["Shoptype", "Checks payment"], ["Signed event", "Reaches your server"], ["Your app", "Grants access"]],
    steps: [
      {
        title: "Share a hosted checkout link",
        body: "For manual fulfillment, copy the published product page URL into your site’s Buy link. Shoptype hosts checkout and the receipt. Check payment in Sell → Orders before recording delivery.",
        link: guide("Set up checkout", "set-up-checkout"),
      },
      {
        title: "Embed checkout on a verified site",
        body: "Verify your HTTPS origin in Products → Embed checkout. Paste the generated script into your page. A pricing table can show both a one-time AI credit pack and a monthly plan. Buyers check out one offer at a time.",
        link: guide("Verify your domain and embed an offer", "embed-checkout"),
      },
      {
        title: "Connect signed-in customers to your SaaS",
        body: "Verify the webhook domain and open Connect my SaaS backend to issue credentials. Keep both keys on your server. Select Require sign-in through my app. In your POST /shoptype/session handler, authenticate the user, check CSRF protection and validate the offer. Use this server-side example with the signed-in user’s opaque ID and a verified origin.",
        example: `// Node.js server, after authentication and product validation
const response = await fetch(
  "https://app.shoptype.com/api/checkout/v1/session",
  {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.SHOPTYPE_APP_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      customer: user.id,
      product: approvedProductId,
      attemptId: request.body.attemptId,
      origin: "https://app.example.com"
    })
  }
)
return new Response(response.body, {
  status: response.status,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
})`,
        tip: "Keep the same attempt ID on retries. For signed-in billing, add data-portal to the embed and implement a same-origin route that verifies the customer and order before requesting a portal session.",
        link: checkout,
      },
      {
        title: "Grant access once per purchase",
        body: "Verify Shoptype-Signature over the timestamp, a dot and the raw request body using the signing key and HMAC-SHA256. Check timestamp freshness and environment. Save the unique event ID and apply the benefit in one transaction before acknowledging. A receipt in the browser alone cannot authorize delivery.",
        tip: "For payment.confirmed, grant the order once. For subscription.updated, keep the highest version and enforce paid_through locally. A failed renewal grants no extra time. Use the verification example in the API guide.",
        link: checkout,
      },
      {
        title: "Connect an existing API to a market",
        body: "Use the Bridge when the market runs checkout. Map purchase and reversal events to your API. Return a stable receipt for a repeated delivery key. Market operators implementing a server can find the manifest and operations in the Shoptype Protocol.",
        link: protocol,
      },
      {
        title: "Ask a coding agent to inspect your project",
        body: "Connect Codex or Claude Code through the Model Context Protocol (MCP) with a read-only developer token stored in your client’s secret settings. Try this prompt.",
        example: "Inspect this application and the public Shoptype checkout guide at https://app.shoptype.com/checkout-guide.md. Use shoptype_account to confirm access. Recommend a hosted link, embed with signed delivery, or market Bridge. Identify the files, human setup steps and Sandbox tests needed. Do not read secrets, edit files or change any accounts.",
        link: guide("Connect a coding agent", "use-a-coding-agent"),
      },
      {
        title: "Test before going live",
        body: "Check the correct seller, amount and buyer. Test a rejected signature and a duplicate event. Verify that a retry grants access only once. For recurring offers, test cancellation, reactivation and failed renewal. For market orders, also confirm the market received the delivery acknowledgment.",
      },
    ],
    next: [checkout, mcp, protocol, guide("Connect a product with the Bridge", "connect-a-product")],
  },
  {
    slug: "use-a-coding-agent",
    group: "Developers and AI agents",
    title: "Use a coding agent with Shoptype",
    description: "Let Codex, Claude Code, or another MCP client help configure and diagnose a seller integration.",
    before: "Sign in to Shoptype with the seller or market access you’ll need. Use a client that supports a remote MCP server with bearer authentication.",
    steps: [
      {
        title: "Create a developer token",
        body: "Open Developer access in Shoptype. Name the token, choose read-only, seller, or seller plus operator access, and set an expiry. Copy the token when it appears and store it in the client’s secure settings. Start with read-only access. Tokens can expire earlier than their chosen duration if the underlying sign-in expires. Keep the token out of prompts and source code.",
      },
      {
        title: "Connect your client and check access",
        body: "Connect to https://app.shoptype.com/mcp over Streamable HTTP with the token using the full integration guide. Ask the agent to read the Shoptype integration guide and report which account, business, and market it can see. Use Sandbox data when setting up a new connection.",
        link: mcp,
      },
      {
        title: "Complete human steps and revoke access when finished",
        body: "Use the web app to accept terms, connect payments, and authorize background delivery. Review launch status and the applicable approval steps before any live change. In Developer access, check token expiry and last use, then revoke the token when you’re finished.",
      },
    ],
    next: [developer, mcp, protocol, guide("Connect an existing product with the Bridge", "connect-a-product")],
  },
];
