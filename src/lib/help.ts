type HelpLink = { label: string; href: string };
type HelpStep = { title: string; body: string; tip?: string; link?: HelpLink };
type HelpGroup = "Get oriented" | "Sell directly" | "Sell in a market" | "Run a market" | "Build an integration";

type HelpGuide = {
  slug: string;
  group: HelpGroup;
  title: string;
  description: string;
  before: string;
  steps: HelpStep[];
  next: HelpLink[];
};

export const helpGroups: HelpGroup[] = [
  "Get oriented", "Sell directly", "Sell in a market", "Run a market", "Build an integration",
];

export const helpPath = (slug: string) => `/help/${slug}/`;

const app = { label: "Open Shoptype", href: "https://app.shoptype.com/" };
const protocol = { label: "Read the Shoptype Protocol", href: "https://app.shoptype.com/shoptype-protocol.md" };
const mcp = { label: "Read the full MCP guide", href: "https://app.shoptype.com/mcp-guide.md" };
const guide = (label: string, slug: string) => ({ label, href: helpPath(slug) });

export const helpGuides: HelpGuide[] = [
  {
    slug: "start-here",
    group: "Get oriented",
    title: "Choose how to use Shoptype",
    description: "Find the right path for your business, product, or market.",
    before: "Think about where customers will buy and how you’ll deliver what they purchase.",
    steps: [
      {
        title: "Sell directly with a checkout link",
        body: "Choose Shoptype Checkout if you want to share a link for a service, digital good, or physical product. Shoptype hosts the product page, cart, checkout, and order status. You receive payments through your connected Stripe account and fulfill the orders.",
        link: guide("Set up Shoptype Checkout", "set-up-checkout"),
      },
      {
        title: "Sell through a market",
        body: "Apply to a participating market or accept its invitation. If your product already has a delivery API, use the Bridge to link the market’s orders to that API. If you fulfill orders yourself, you can bring a Shoptype catalog into a compatible market.",
        link: guide("Connect a product with the Bridge", "connect-a-product"),
      },
      {
        title: "Operate an agentic market",
        body: "A market is where people or authorized AI agents discover and buy products. In Manage Markets, owners can connect their market, review sellers, and approve each integration for testing and launch.",
        link: guide("Connect and run a market", "run-a-market"),
      },
      {
        title: "Check which business and market you’re working in",
        body: "Your sign-in identifies you. A business profile represents the seller business you’re working for. A seller seat is your permission to sell in a particular market. Market ownership gives you operator access. Check the email in the header and the selected business profile or market before making changes.",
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
    before: "Have a business name, a product description and one-time USD price, and access to the seller’s Stripe account. Use a Shoptype workspace marked test mode and a Stripe Sandbox account for practice.",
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
        body: "In Products, choose Add product. Enter the name, description, product type, and price. For a physical good, enter the countries you ship to and a flat shipping fee. Choose Save product, then Publish checkout link. Use Open shareable product page to check and copy the link. Unpublish checkout link takes it out of sale.",
        tip: "If publishing is unavailable, confirm the selected business is connected to Stripe in Payments.",
      },
      {
        title: "Test payment and delivery, then repeat in live mode",
        body: "Open the test link as a buyer. Add one or more products from the same seller, review the total, and pay using a Stripe Sandbox test card. Check the buyer’s order status, then open Sell → Orders and verify the payment and fulfillment controls. When ready for real sales, connect live Stripe and publish the link in the live workspace.",
        tip: "Share the live product link with real customers. Before sending it out, confirm the public product details, shipping terms, and the account receiving payment.",
      },
    ],
    next: [guide("Manage orders and refunds", "manage-orders"), guide("See the buyer journey", "buy-through-checkout")],
  },
  {
    slug: "embed-checkout",
    group: "Sell directly",
    title: "Embed checkout on your website",
    description: "Add a Buy button, a product card, or a pricing table to your own site.",
    before: "Embedding is available to pilot businesses. You need a published service or digital good, access to your DNS settings, and a page where you can paste a script.",
    steps: [
      {
        title: "Verify your website",
        body: "In Sell → Products, open Embed checkout. Enter your website’s HTTPS address and select Add website. Copy the challenge into the DNS TXT record shown for your domain. Select Verify website once the record is available.",
      },
      {
        title: "Choose your offer and copy the code",
        body: "Select a layout and the products to display. Preview your offer, select Copy embed code, then paste it on your website. Buyers choose one item and pay in an inline form. Use the hosted cart for shipping or multi-item purchases.",
      },
      {
        title: "Connect signed-in accounts if needed",
        body: "For manual delivery, fulfill paid orders in Sell → Orders. To grant access automatically, choose Require sign-in through my app and have your developer set up the server connection. Test a purchase in Sandbox and check that the correct account receives access once.",
        link: { label: "Server integration guide", href: "https://app.shoptype.com/checkout-guide.md" },
      },
    ],
    next: [guide("Manage orders and refunds", "manage-orders"), guide("Sell subscriptions", "subscriptions")],
  },
  {
    slug: "subscriptions",
    group: "Sell directly",
    title: "Sell monthly or annual subscriptions",
    description: "Set up automatic renewals and give buyers a way to manage billing.",
    before: "Subscriptions are available to pilot businesses. Connect the seller’s Stripe account and configure Stripe’s customer portal for invoices, payment updates, and end-of-period cancellation.",
    steps: [
      {
        title: "Save the billing portal link",
        body: "Open Sell → Subscriptions and save the Stripe portal login link for the current account and mode. Buyers can use Manage billing after checkout. Share the portal login link with buyers who need to return later.",
      },
      {
        title: "Publish one plan per product",
        body: "Under Products, add a new service or digital good. Select Monthly or Annual under Billing, enter the USD price per period and publish. Share the product page or use an embed if enabled. Each subscription checks out separately.",
      },
      {
        title: "Track renewals and access",
        body: "Review payment status, invoices and the paid-through date in Subscriptions. Grant access through the paid period. A failed renewal adds no time. Restore access after a successful payment. A scheduled cancellation preserves the paid period.",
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
        body: "Find the payment in the seller’s connected Stripe account. Use Stripe to issue a full or partial refund under the applicable sales terms, or respond to a dispute. Refresh Orders in Shoptype to see the updated payment status.",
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
    before: "Open the seller’s product link. Guest checkout is available.",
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
        body: "Use the market directory to apply or accept the market operator’s invitation with the invited email. After approval and any market setup, open the seller workspace for the market and confirm the business and seller seat.",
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
        tip: "Use a service or digital product for market checkout. Use a standalone checkout link for physical goods until the target market verifies checkout shipping support.",
      },
      {
        title: "Test a market order and report delivery",
        body: "Follow the Bridge testing steps with the market operator. Make a Sandbox purchase, find the order in Sell → Orders, and mark it delivered. Confirm the market acknowledges fulfillment. After certification, have the operator activate the approved production configuration.",
      },
    ],
    next: [guide("Connect an existing product with the Bridge", "connect-a-product"), guide("Manage orders and refunds", "manage-orders")],
  },
  {
    slug: "run-a-market",
    group: "Run a market",
    title: "Connect and run a market",
    description: "Bring sellers into your market and take each integration from application to activation.",
    before: "For an existing market, sign in as its owner and confirm that its backend supports Shoptype Protocol. If you’re starting a new market, use the guided launch application.",
    steps: [
      {
        title: "Connect an existing market or apply to launch",
        body: "In Manage Markets, select your market and open Settings. Expand the market server connection section and enter the server’s public address so Shoptype can verify the supported protocol and your access. If you’re launching a new market, use the guided application to tell Shoptype what you’re building.",
        link: { label: "Apply to launch a market", href: "/#launch" },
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
    slug: "use-a-coding-agent",
    group: "Build an integration",
    title: "Use a coding agent with Shoptype",
    description: "Let Codex, Claude Code, or another MCP client help configure and diagnose a seller integration.",
    before: "Sign in to Shoptype with the seller or market access you’ll need. Use a client that supports a remote MCP server with bearer authentication.",
    steps: [
      {
        title: "Create a developer token",
        body: "Open Developer access in Shoptype. Name the token, choose read-only, seller, or seller plus operator access, and set an expiry. Copy the token when it appears and store it in the client’s secure settings. The token uses your existing workspace access.",
      },
      {
        title: "Connect your client and check access",
        body: "Configure the Shoptype MCP endpoint with the token using the full integration guide. Ask the agent to read the Shoptype integration guide and report which account, business, and market it can see. Use Sandbox data when setting up a new connection.",
        link: mcp,
      },
      {
        title: "Complete human steps and revoke access when finished",
        body: "Use the web app to accept terms, connect payments, and authorize background delivery. Review launch status and the applicable approval steps before any live change. In Developer access, check token expiry and last use, then revoke the token when you’re finished.",
      },
    ],
    next: [mcp, protocol, guide("Connect an existing product with the Bridge", "connect-a-product")],
  },
];
