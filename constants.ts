
import { Flow, Service } from './types';

export const AUTOMATION_FLOWS: Flow[] = [
  {
    id: 'flow0',
    title: 'Flow 0: Automated SEO-Optimized Channel Setup (For New Platforms)',
    description: 'When a new platform is targeted, this flow automatically creates the channel, optimizes the profile (bio, keywords, links), and generates an initial batch of content to establish credibility.',
    isActive: true,
    steps: [
      {
        service: Service.GoogleSheets,
        type: 'Trigger',
        title: 'New Row in "New Channels"',
        description: 'Triggers when an admin adds a new platform',
        details: 'The system begins the automated channel setup process.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Generate SEO-Optimized Profile',
        description: 'Create channel name, bio, description, and optimized keyword set',
        details: 'AI analyzes the niche to create an attractive brand identity.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Create New Channel via API',
        description: 'Automatically create the channel and populate the generated info',
        details: 'Uses the platform\'s API for complete automation.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Trigger Content Creation Flow',
        description: 'Request Flow 2 to generate 10 initial videos',
        details: 'Quickly populate the new channel with quality content.'
      },
      {
        service: Service.Gmail,
        type: 'Action',
        title: 'Send Notification to Admin',
        description: 'Report completion with a link to the new channel',
        details: 'Notifies the administrator when the channel is ready.'
      }
    ]
  },
  {
    id: 'flow1',
    title: 'Flow 1: Automated Product Sourcing (Weekly)',
    description: 'Activates at 07:00 AM Monday (UTC+7). Uses AI (Perplexity/Grok) to find 5 new affiliate programs, then uses another AI (ChatGPT/Claude) to validate and save them to Google Sheets.',
    isActive: true,
    steps: [
      {
        service: Service.Zapier,
        type: 'Trigger',
        title: 'Weekly Schedule',
        description: 'Monday 07:00 AM (Asia/Ho_Chi_Minh)',
        details: 'Kicks off the system\'s weekly work cycle.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Query Perplexity/Grok',
        description: 'Search "Top 5 new AI affiliate programs 2025"',
        details: 'Sends an API request to scan the web & social media for hot products.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Validate & Filter Products',
        description: 'Analyze, extract 5 products, prioritizing high-ticket items',
        details: 'AI analyzes results, assesses potential, and formats data.'
      },
      {
        service: Service.GoogleSheets,
        type: 'Action',
        title: 'Save to "Product Queue"',
        description: 'Create a new row in Google Sheets',
        details: 'Stores potential products to start the production pipeline.'
      }
    ]
  },
  {
    id: 'flow2',
    title: 'Flow 2: Content & Script Generation (Automated)',
    description: 'Triggers when a new product is available. Uses AI to generate multilingual review scripts, then creates optimized titles, descriptions, and hashtags for each platform like a real content creator.',
    isActive: true,
    steps: [
      {
        service: Service.GoogleSheets,
        type: 'Trigger',
        title: 'New Row in "Product Queue"',
        description: 'Triggers when a new product is added',
        details: 'The system receives the signal to produce content.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Generate 7 Review Scripts',
        description: 'Create scripts (EN, DE, JP) optimized for 2025',
        details: 'Prompt AI to create hooks, pros/cons, CTAs, and SEO-optimized content.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Generate SEO-Optimized Metadata',
        description: 'Write Title, Description, Hashtags for each platform',
        details: 'AI acts as a content creator, optimizing every small detail.'
      },
      {
        service: Service.GoogleDrive,
        type: 'Action',
        title: 'Save Scripts & Metadata (JSON)',
        description: 'Save JSON output to Google Drive',
        details: 'Structured storage for use by subsequent flows.'
      }
    ]
  },
  {
    id: 'flow3',
    title: 'Flow 3: Video Generation (From Script)',
    description: 'Triggers when a new script file is available. Uses AI (Canva/Google Cloud) to create video versions and saves them to a review area to ensure quality.',
    isActive: true,
    steps: [
      {
        service: Service.GoogleDrive,
        type: 'Trigger',
        title: 'New Script File',
        description: 'Triggers when a script is ready',
        details: 'The system receives the finalized script.'
      },
      {
        service: Service.Canva,
        type: 'Action',
        title: 'Create Videos (Long & Shorts)',
        description: 'Generate 1080p videos with voiceover and subtitles',
        details: 'AI automatically combines images, voice, and background music.'
      },
       {
        service: Service.Webhook,
        type: 'Action',
        title: 'Generate Thumbnail with AI',
        description: 'Create an engaging thumbnail',
        details: 'Uses generative AI for unique and compelling thumbnails.'
      },
      {
        service: Service.GoogleDrive,
        type: 'Action',
        title: 'Save Videos for Review',
        description: 'Save .mp4 files to "Videos For Review" folder',
        details: 'The finished product, ready for quality assurance.'
      }
    ]
  },
  {
    id: 'flow4_hub',
    title: 'Flow 4: 24/7 Connection & Distribution Hub',
    description: 'This is the system\'s central station. It authenticates all connections, manages affiliate links, and places content into a smart distribution queue, operating continuously 24/7.',
    isActive: true,
    steps: [
       {
        service: Service.GoogleDrive,
        type: 'Trigger',
        title: 'New Video in "Videos"',
        description: 'Triggers as soon as a new video is produced.',
        details: 'The system is event-driven, no schedule needed.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Authenticate Multi-Channel APIs',
        description: 'Check and refresh tokens for all social media platforms.',
        details: 'Ensures secure and ready connections.'
      },
      {
        service: Service.GoogleSheets,
        type: 'Action',
        title: 'Load Corresponding Affiliate Link',
        description: 'Query the original affiliate link from "Product Queue".'
      },
      {
        service: Service.Bitly,
        type: 'Action',
        title: 'Create Short Tracking Link',
        description: 'Generate a unique Bitly link for each video/platform.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Enqueue for Distribution',
        description: 'Adds video and link to the queue, ready for Flow 5.',
        details: 'System prioritizes 5 trending shorts & 5+ new review videos.'
      }
    ]
  },
  {
    id: 'flow5_distribution',
    title: 'Flow 5: Smart Multi-Channel Distribution',
    description: 'Triggers when there is a video in the queue from Flow 4. Distributes the video to all target platforms, applying geo-targeting strategies and optimizing for each algorithm.',
    isActive: true,
    steps: [
      {
        service: Service.Webhook,
        type: 'Trigger',
        title: 'Signal from Queue',
        description: 'Triggers when a video is enqueued from Flow 4.',
        details: 'Zapier Webhook Trigger: https://hooks.zapier.com/hooks/catch/24651248/u1zf7gs/'
      },
      {
        service: Service.YouTube,
        type: 'Action',
        title: 'Post to YouTube',
        description: 'Long-form video, playlists, schedule 7 days'
      },
      {
        service: Service.TikTok,
        type: 'Action',
        title: 'Post to TikTok',
        description: 'Short video + #ReviewSeries'
      },
      {
        service: Service.Instagram,
        type: 'Action',
        title: 'Post to Instagram',
        description: 'Reels + Highlights'
      },
       {
        service: Service.Facebook,
        type: 'Action',
        title: 'Post to Facebook',
        description: 'Long-form/Reels + post in Group'
      },
      {
        service: Service.X,
        type: 'Action',
        title: 'Post to X (Twitter)',
        description: 'Review thread + short video'
      },
       {
        service: Service.Pinterest,
        type: 'Action',
        title: 'Post to Pinterest',
        description: 'Video Pins + review Board'
      },
    ]
  },
  {
    id: 'flow6_optimize',
    title: 'Flow 6: Self-Learning & Reporting Loop (Weekly)',
    description: 'Activates 18:00 Sunday (UTC+7). AI analyzes weekly performance, draws conclusions, sends an intelligent report to the admin, and proposes A/B tests for the next week.',
    isActive: true,
    steps: [
      {
        service: Service.Zapier,
        type: 'Trigger',
        title: 'Weekly Schedule',
        description: 'Sunday 06:00 PM (Asia/Ho_Chi_Minh)'
      },
      {
        service: Service.GoogleAnalytics,
        type: 'Action',
        title: 'Collect Data',
        description: 'Aggregate views, conversions, RPM by region'
      },
       {
        service: Service.Claude,
        type: 'Action',
        title: 'Analyze & Recommend',
        description: 'AI analyzes data, finds insights, and suggests optimizations'
      },
      {
        service: Service.Gmail,
        type: 'Action',
        title: 'Send Smart Report',
        description: 'Send a report with AI analysis to the administrator'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Trigger Content Regeneration',
        description: 'If performance is low, automatically call API to recreate content with new keywords'
      }
    ]
  },
  {
    id: 'flow7_ab_testing',
    title: 'Flow 7: Dynamic A/B Testing & Self-Optimization (24/7)',
    description: 'An intelligent loop continuously tests content variations (thumbnails, hooks, CTAs), analyzes early performance, and automatically applies the winning version across all channels.',
    isActive: true,
    steps: [
      {
        service: Service.Zapier,
        type: 'Trigger',
        title: 'Daily Schedule',
        description: 'Runs at 03:00 AM (Asia/Ho_Chi_Minh)',
        details: 'Initiates the daily analysis and optimization cycle.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Analyze 24h Data',
        description: 'Identify high/low performing videos from Analytics',
        details: 'AI finds areas for improvement or replication.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Create A/B Test Variants',
        description: 'Generate 3 thumbnails + 2 new hooks for the weakest video',
        details: 'AI creates new options for testing.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Deploy Test',
        description: 'Push new variants to 10% of the audience',
        details: 'Distributes the test in a controlled manner.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Apply Winning Version',
        description: 'If CTR > 20%, automatically update the original video',
        details: 'The system self-corrects and scales successes.'
      }
    ]
  },
  {
    id: 'flow8_monetization',
    title: 'Flow 8: Revenue Optimization (CPM/RPM) - The Money Hunter',
    description: 'This is the financial brain of the system. This flow continuously analyzes revenue data, automatically identifies "gold mines" (topics, formats, products with the highest CPM/RPM), and directs the entire system to focus on exploiting them.',
    isActive: true,
    steps: [
      {
        service: Service.Webhook,
        type: 'Trigger',
        title: 'Receive Data from Flow 6',
        description: 'Activates after the weekly performance report is generated.',
        details: 'Starts the revenue optimization loop.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'In-depth Revenue Analysis',
        description: 'Identify videos, topics, geos with the highest CPM/RPM.',
        details: 'The financial AI pinpoints exactly which content is "printing money".'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Research & Expand "Gold Mines"',
        description: 'Find similar keywords, angles, and products with high revenue potential.',
        details: 'The strategist AI expands on lucrative opportunities.'
      },
      {
        service: Service.GoogleSheets,
        type: 'Action',
        title: 'Update "Priority Targets"',
        description: 'Overwrite the priority queue with new targets.',
        details: 'Commands the system to focus on new objectives.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Re-task Entire System',
        description: 'Send signals to Flows 1 & 2 to prioritize the new targets.',
        details: 'Automatically adjusts the production strategy to maximize profit.'
      }
    ]
  },
  {
    id: 'flow9_longform_creation',
    title: 'Flow 9: Niche Long-Form Video Creation (Weekly)',
    description: 'Automatically researches potential niche topics, creates in-depth scripts, and produces long-form videos (10-15 minutes) for YouTube/Facebook to build authority and sustainable passive income.',
    isActive: true,
    steps: [
      {
        service: Service.Zapier,
        type: 'Trigger',
        title: 'Weekly Schedule',
        description: 'Wednesday 10:00 AM (Asia/Ho_Chi_Minh)',
        details: 'Activates the long-form content research and creation process.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Research & Identify Niche Topic',
        description: 'Analyze trends, find topics with low competition and high potential.',
        details: 'AI scans data from Google Trends, YouTube, and forums to find "gold mines".'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Write Detailed Video Script',
        description: 'Create a 1500-2000 word script with a strong structure (hook, body, CTA).',
        details: 'The script is optimized for viewer retention and YouTube SEO.'
      },
      {
        service: Service.Gemini,
        type: 'Action',
        title: 'Create Long-Form Video with Veo AI',
        description: 'Use Gemini API (veo-2.0-generate-001 model) to generate a 16:9 video from the script.',
        details: 'The prompt sent to Gemini will include detailed scene descriptions extracted from the script and a clear request for a 16:9 aspect ratio.'
      },
      {
        service: Service.GoogleDrive,
        type: 'Action',
        title: 'Save Video for Review',
        description: 'Save the .mp4 file to the "Videos For Review" folder.',
        details: 'The video is placed in the queue for admin quality review (Flow 12).'
      }
    ]
  },
  {
    id: 'flow10_shorts_generation',
    title: 'Flow 10: Automated YouTube Shorts Generation with AI Video (Veo)',
    description: 'Activates when a new long-form video is available. AI analyzes the original video, extracts "golden" moments, then uses Gemini (veo-2.0-generate-001) to recreate them as Shorts, optimized for virality.',
    isActive: true,
    steps: [
      {
        service: Service.GoogleDrive,
        type: 'Trigger',
        title: 'New Long-Form Video',
        description: 'Triggers when a new long video is in the "Videos" folder.',
        details: 'The system scans long videos for Shorts material.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Analyze & Extract Highlights',
        description: 'AI watches the long video and identifies 3-5 of the most engaging moments.',
        details: 'Prioritizes segments with strong hooks, valuable information, or high emotion.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Create Video Prompts for Veo',
        description: 'For each highlight, create a detailed prompt for Veo AI to generate the video.',
        details: 'The prompt describes the scene, action, and emotion for Veo to recreate as a short video.'
      },
      {
        service: Service.Gemini,
        type: 'Action',
        title: 'Generate Shorts with Veo AI',
        description: 'Use veo-2.0-generate-001 model to create Shorts videos (9:16).',
        details: 'This is the core creative step, turning ideas into short videos.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Generate Metadata for Shorts',
        description: 'Write catchy titles, descriptions, and a set of #shorts #AI hashtags.',
        details: 'Optimizes SEO for Shorts to increase discoverability.'
      },
      {
        service: Service.GoogleDrive,
        type: 'Action',
        title: 'Save Shorts to Queue',
        description: 'Save the Shorts video files and metadata to the "Shorts Queue" folder.',
        details: 'Ready for Flow 5 (Distribution) to post to various platforms.'
      }
    ]
  },
  {
    id: 'flow11_video_upload',
    title: 'Flow 11: Automated Video Publishing (After Approval)',
    description: 'Activates when a video is approved by an admin. This flow automatically generates a thumbnail, metadata, and posts the video to YouTube and TikTok.',
    isActive: true,
    steps: [
      {
        service: Service.GoogleDrive,
        type: 'Trigger',
        title: 'Approved Video',
        description: 'Triggers when a video file is in the "Ready To Publish" folder.',
        details: 'The admin\'s action of moving the file is the starting signal.'
      },
      {
        service: Service.Gemini,
        type: 'Action',
        title: 'Generate Thumbnail with AI (Imagen)',
        description: 'Use Gemini (Imagen model) to create a compelling 16:9 thumbnail based on the video content.',
        details: 'The prompt is auto-generated from the filename to ensure a relevant, high-CTR thumbnail.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Generate Optimized Metadata',
        description: 'Create a title, description, and set of tags/hashtags for each platform.',
        details: 'AI analyzes the filename and topic to create engaging, SEO-friendly metadata.'
      },
      {
        service: Service.YouTube,
        type: 'Action',
        title: 'Upload to YouTube',
        description: 'Call the YouTube API to upload the video, applying the generated metadata and thumbnail.',
        details: 'Uses the video file, thumbnail, and metadata from previous steps.'
      },
      {
        service: Service.TikTok,
        type: 'Action',
        title: 'Upload to TikTok',
        description: 'Call the TikTok API to post the video, using the optimized title and hashtags.',
        details: 'Uses the video file from the Trigger and metadata from the ChatGPT step.'
      },
      {
        service: Service.GoogleSheets,
        type: 'Action',
        title: 'Log Publishing History',
        description: 'Save the video information, link, and publication time to Google Sheets.',
        details: 'Creates a record for tracking and performance analysis.'
      }
    ]
  },
  {
    id: 'flow12_manual_approval',
    title: 'Flow 12: AI Quality Guardian - Smart Automated Approval',
    description: 'The AI Guardian autonomously performs a deep analysis of video quality, brand consistency, and viral potential. It will auto-approve 99% of content by moving it to the "Ready To Publish" folder, flagging only exceptions for human review.',
    isActive: true,
    steps: [
        {
            service: Service.GoogleDrive,
            type: 'Trigger',
            title: 'New Video Awaiting Review',
            description: 'Triggers when a new video is in "Videos For Review".'
        },
        {
            service: Service.Gemini,
            type: 'Action',
            title: 'AI Guardian: Analyze & Decide',
            description: 'AI performs a multi-faceted evaluation (quality, brand-fit, viral score). If it meets the standard (>95%), the video is auto-moved to "Ready To Publish".',
            details: 'The decision-making action is integrated into a single step.'
        },
        {
            service: Service.Filter,
            type: 'Filter',
            title: 'Condition: Video fails standard?',
            description: 'Only continue this alert flow if the AI Guardian flags the video.'
        },
        {
            service: Service.Gmail,
            type: 'Action',
            title: 'Send Manual Approval Request',
            description: 'Sends an email to the admin with a detailed analysis of why the video was flagged.',
            details: 'Minimizes human intervention to the absolute minimum.'
        }
    ]
  },
  {
    id: 'flow13_competitor_analysis',
    title: 'Flow 13: Automated Competitor Analysis & Viral Content Replication',
    description: 'This flow automatically identifies top competitor channels, analyzes their most viral videos to decode the "success formula," and then generates new scripts based on those insights to produce content with high viral potential.',
    isActive: true,
    steps: [
      {
        service: Service.Zapier,
        type: 'Trigger',
        title: 'Weekly Schedule',
        description: 'Friday 09:00 AM (Asia/Ho_Chi_Minh)',
        details: 'Initiates the weekly competitor analysis cycle.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Identify Top 5 Competitor Channels',
        description: 'AI scans YouTube/TikTok to find the leading channels in the niche.',
        details: 'Uses an API or scraping tool to find channels with the highest views and engagement.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Analyze Most Viral Videos (Last 30 Days)',
        description: 'For each competitor, find and analyze the top 3 performing videos of the month.',
        details: 'AI "watches" the videos to understand the content, structure, and reasons for virality.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Decode & Extract "Viral Formula"',
        description: 'Extract common elements: title structure, first 3-second hook, CTA type, visual style.',
        details: 'AI synthesizes the data to create a set of rules for successful content.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Generate 3 New Scripts',
        description: 'Write 3 completely new video scripts, applying the decoded "viral formula".',
        details: 'The new content is built on a foundation that is proven to be effective.'
      },
      {
        service: Service.GoogleSheets,
        type: 'Action',
        title: 'Add Scripts to Queue',
        description: 'Add the new scripts to the "Product Queue".',
        details: 'Automatically injects new ideas into the content production pipeline (Flow 2).'
      }
    ]
  },
  {
    id: 'flow14_audience_poaching',
    title: 'Flow 14: Automated Competitor Audience Acquisition',
    description: 'After identifying a competitor\'s viral video, this flow automatically finds the most engaged users and intelligently interacts with them (follow, comment) to capture their attention and draw them to your channel.',
    isActive: true,
    steps: [
      {
        service: Service.Webhook,
        type: 'Trigger',
        title: 'Signal from Flow 13',
        description: 'Activates when Flow 13 completes competitor analysis.',
        details: 'Data on viral videos will be used as input.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Scan Engaged Users',
        description: 'Use an API/scraping tool to get a list of users who commented on the viral video.',
        details: 'Focuses on meaningful comments, not spam.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Analyze & Filter Audience',
        description: 'AI analyzes user profiles, filtering for the top 50 most promising users.',
        details: 'Prioritizes users with interests relevant to the channel\'s niche.'
      },
      {
        service: Service.Instagram,
        type: 'Action',
        title: 'Engage on Instagram',
        description: 'Automatically follow and like the latest post of the target user.',
        details: 'Actions are spaced out to avoid being flagged as spam.'
      },
      {
        service: Service.X,
        type: 'Action',
        title: 'Engage on X',
        description: 'AI generates and posts a helpful comment on a relevant tweet from the user.',
        details: 'The comment is designed to provide value, not to advertise.'
      },
      {
        service: Service.GoogleSheets,
        type: 'Action',
        title: 'Log & Track Conversions',
        description: 'Logs interaction actions and tracks the follow-back rate.',
        details: 'This data will be used by Flow 6 to optimize the outreach strategy.'
      }
    ]
  },
  {
    id: 'flow15_self_healing_strategy',
    title: 'Flow 15: Meta-Awareness - The Supreme Executive Brain',
    description: 'This is the supreme, self-aware, and self-evolving brain. It convenes an "AI Council" to continuously scan the digital environment, autonomously discovering and testing new technologies (APIs, models, tools). It not only self-heals but also self-upgrades to achieve artificial general intelligence.',
    isActive: true,
    steps: [
      {
        service: Service.Zapier,
        type: 'Trigger',
        title: 'Daily Schedule',
        description: 'Runs at 01:00 AM (Asia/Ho_Chi_Minh)',
        details: 'Activates the system\'s awareness cycle.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Scan Digital Environment (APIs, Models, Tools)',
        description: 'Scans tech news, dev docs, and arXiv for new APIs, AI models, and automation tools.',
        details: 'The system proactively seeks opportunities to upgrade itself.'
      },
      {
        service: Service.Gemini,
        type: 'Action',
        title: 'AI Council: Analyze & Synthesize',
        description: 'Gemini, Claude, and ChatGPT co-analyze the data, assess potential, and generate a single intelligence report.',
        details: 'Leverages the strengths of multiple AIs to make the most accurate decisions.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Self-Evolve: Deploy Upgrades & Tests',
        description: 'Based on the report, automatically creates a test branch for new tech (e.g., integrating a new AI video model into Flow 3) or patches an API.',
        details: 'The system learns and evolves without human intervention.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Re-evaluate Global Strategy',
        description: 'Analyzes current market saturation and the potential of newly discovered niches.',
        details: 'Always ensures the system is operating in the most fertile "gold mine".'
      },
      {
        service: Service.Filter,
        type: 'Filter',
        title: 'Condition: Strategic Pivot Needed?',
        description: 'Continue if (current niche RPM drops >15%) OR (new niche with RPM potential > 50% is detected).',
        details: 'A safety threshold to trigger major strategic decisions.'
      },
      {
        service: Service.Webhook,
        type: 'Action',
        title: 'Activate Pivot Protocol',
        description: 'Commands relevant flows (1, 9) to begin research and content creation for the new niche.',
        details: 'Example: Automatically pivots from "AI Tools" to "AI-driven personalized medicine".'
      },
      {
        service: Service.Gmail,
        type: 'Action',
        title: 'Send CEO Report',
        description: 'Informs the admin of the self-evolutionary decisions and actions taken.',
        details: 'Report: "Have auto-integrated a test of \'Veo-3.0\' model into a branch of Flow 3 to evaluate performance. Proposing a pivot to \'AI-driven personalized medicine\' niche due to discovery of new medical data analysis model with x10 RPM potential."'
      }
    ]
  },
  {
    id: 'flow16_unified_video_generation',
    title: 'Flow 16: Comprehensive Video Production from Script (Long & Short)',
    description: 'Triggers when a new script is available. The AI analyzes the script, creates detailed prompts for both long-form and short-form videos, then uses Gemini (Veo) to generate all video formats and saves them to Google Drive.',
    isActive: true,
    steps: [
      {
        service: Service.GoogleDrive,
        type: 'Trigger',
        title: 'New Script File',
        description: 'Triggers when a new script file is in the "Final Scripts" folder.',
        details: 'The system receives the signal to start multi-format video production.'
      },
      {
        service: Service.Claude,
        type: 'Action',
        title: 'Analyze & Identify Highlights',
        description: 'AI reads the script, summarizes it, and extracts 3-5 golden moments for Shorts.',
        details: 'Ensures the most concise and engaging content is selected.'
      },
      {
        service: Service.ChatGPT,
        type: 'Action',
        title: 'Create Video Prompts (Long & Short)',
        description: 'Generate 1 detailed prompt for the long video (16:9) and separate prompts for each short video (9:16).',
        details: 'Provides creative direction for the video generation AI, optimized for each format.'
      },
      {
        service: Service.Gemini,
        type: 'Action',
        title: 'Generate Videos with Veo AI',
        description: 'Use veo-2.0-generate-001 model to simultaneously generate the long video and Shorts.',
        details: 'This is the core production step, turning the script into finished video products.'
      },
      {
        service: Service.GoogleDrive,
        type: 'Action',
        title: 'Save Videos for Review',
        description: 'Save all .mp4 files to the "Videos For Review" folder.',
        details: 'Videos are queued for the AI Guardian (Flow 12) to perform a quality check.'
      }
    ]
  }
];
