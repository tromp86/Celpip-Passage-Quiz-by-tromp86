/* =========================================================
   DATA
   Replace this array with your own texts. Each text has
   exactly 5 "questions". Each question is a "q" string,
   an "options" array, and a "correct" index.

   "body" can be a paragraph-separated string — just paste
   your text with a blank line between paragraphs, same as
   you'd write it anywhere else — or an array of paragraph
   strings if you prefer. Either way it renders as separate
   <p> elements.
   ========================================================= */
const TEXTS = [
{
  id: "t1",
  title: "Urgent Update: Orthopedic Referral & Imaging Discrepancy",
  body: `Subject: Urgent Update: Orthopedic Referral & Imaging Discrepancy

Dear Mr. Carter,

I’m writing to follow up on your visit with Dr. Hannah Patel on November 18 regarding the persistent swelling and clicking in your right knee. Earlier this week, we sent an urgent referral to the Westview Orthopedic Clinic, and they’ve confirmed an initial consultation with Dr. Gregory Shaw on Thursday, December 10, at 10:15 AM at their main office (Suite 310, 880 Pine Street).

However, while putting your file together, Dr. Patel spotted an unexpected issue with the imaging records from Valley Diagnostic Centre. Even though your requisition clearly specified your right knee, the radiologist’s report in your chart describes a minor meniscus tear in your left knee—and lists the scan date as November 2, despite your actual appointment taking place on November 12. It looks like the centre may have accidentally merged your report with another patient’s file. We’ve already contacted them to look into this, and they assured us they’ll track down the correct images before the end of the week.

In the meantime, please plan to keep the December 10 appointment so you don’t lose your spot—Dr. Shaw’s waitlist currently runs over four months. Be sure to bring your provincial health card, a list of current medications, and a pair of loose shorts for the exam. Since there’s a slight chance the corrected X-ray and MRI disk won’t come through electronically in time, we’d also like you to drop by Northside Family Medical Clinic on Wednesday afternoon to pick up a backup hard copy just in case. Please arrive at Westview 20 minutes early to fill out their new patient intake forms.

Could you reply to this email or call us at (403) 555-0164 by Tuesday, December 1, to confirm the date and let us know if you’ve had any new symptoms since your last visit?

Kind regards,
Rachel Adams
Medical Office Assistant
Northside Family Medical Clinic

---

Reply Email (Questions 7–11)
Subject: Re: Urgent Update: Orthopedic Referral & Imaging Discrepancy

Hi Rachel,

Thanks so much for (7) ______ that mix-up before my appointment—I honestly didn’t even think to check which side was listed when the technician handed me my slip! That actually explains something strange, too: when I checked my provincial health portal last night, I noticed a completely unfamiliar prescription note under my imaging tab and just assumed it was a (8) ______ in the app. I’m really glad Dr. Patel looked closer.

Unfortunately, I’ve run into a scheduling conflict on Thursday, December 10. My supervisor just enrolled me in a mandatory safety certification course that runs all morning from 8:00 AM to 12:30 PM. Since Dr. Shaw’s waitlist is over four months long, I definitely don’t want to cancel and go to the (9) ______. Could you ask Westview if they have anything open later that Thursday after 2:00 PM, or maybe an early slot on Friday, December 11?

If I truly have to miss the course, I can try asking my manager to move me to next month’s session, though I’d rather keep that as a (10) ______. On the bright side, my knee hasn’t locked up again this week, though it still feels noticeably stiff whenever I climb stairs or kneel at work.

I’ll (11) ______ Northside on Wednesday around 4:00 PM to pick up the backup report—hopefully Valley Diagnostic Centre will have everything sorted out by then! Thanks again for staying on top of this.

Best regards,
Michael Carter
(403) 555-0189`,
  questions: [
    {
      q: "1. What is the main purpose of Rachel’s email?",
      options: [
        "To cancel Mr. Carter’s consultation with Dr. Gregory Shaw",
        "To share appointment details and flag a mistake in his medical imaging",
        "To tell Mr. Carter that he needs surgery on his left knee",
        "To remind Mr. Carter to book a follow-up visit with Dr. Patel"
      ],
      correct: 1
    },
    {
      q: "2. What discrepancy did Dr. Patel discover in the report from Valley Diagnostic Centre?",
      options: [
        "The X-ray images were completely blurry and unreadable",
        "The report showed the wrong knee and an incorrect scan date",
        "The imaging centre had lost Mr. Carter’s provincial health card",
        "The referral was sent to the wrong orthopedic clinic"
      ],
      correct: 1
    },
    {
      q: "3. Why does Rachel advise Mr. Carter to keep his December 10 appointment?",
      options: [
        "Valley Diagnostic Centre has already sent the corrected images electronically",
        "Dr. Shaw is going on vacation for four months in January",
        "Rescheduling would likely mean waiting over four months for another slot",
        "His referral will expire if he doesn’t visit Westview this year"
      ],
      correct: 2
    },
    {
      q: "4. Which of the following is Mr. Carter NOT asked to bring to Westview Orthopedic Clinic?",
      options: [
        "A pair of loose-fitting shorts",
        "His provincial health card",
        "A list of his current medications",
        "His original requisition slip from November 18"
      ],
      correct: 3
    },
    {
      q: "5. Why should Mr. Carter visit Northside Family Medical Clinic on Wednesday afternoon?",
      options: [
        "To pick up a physical backup copy of his imaging if needed",
        "To fill out Westview’s new patient intake forms",
        "To have his right knee scanned a second time",
        "To meet briefly with Dr. Patel before his trip"
      ],
      correct: 0
    },
    {
      q: "6. The phrase \"track down the correct images\" in paragraph 2 is closest in meaning to:",
      options: [
        "Delete the incorrect files permanently",
        "Find and retrieve the right scan records",
        "Print extra copies of the radiologist’s summary",
        "Transfer Mr. Carter’s file to another hospital"
      ],
      correct: 1
    },
    {
      q: "7. Thanks so much for (7) ______ that mix-up before my appointment...",
      options: [
        "causing",
        "catching",
        "ignoring",
        "hiding"
      ],
      correct: 1
    },
    {
      q: "8. ...and just assumed it was a (8) ______ in the app.",
      options: [
        "feature",
        "benefit",
        "glitch",
        "discount"
      ],
      correct: 2
    },
    {
      q: "9. ...I definitely don’t want to cancel and go to the (9) ______.",
      options: [
        "back of the line",
        "front of the office",
        "end of the day",
        "middle of the week"
      ],
      correct: 0
    },
    {
      q: "10. ...though I’d rather keep that as a (10) ______.",
      options: [
        "first choice",
        "quick fix",
        "last resort",
        "daily routine"
      ],
      correct: 2
    },
    {
      q: "11. I’ll (11) ______ Northside on Wednesday around 4:00 PM to pick up the backup report...",
      options: [
        "put off",
        "swing by",
        "call off",
        "run out of"
      ],
      correct: 1
    }
  ]
},
{
  id: "t2",
  title: "Invitation: Central Alberta Small Business Mixer (Plus a Quick Venue Update!)",
  body: `Subject: Invitation: Central Alberta Small Business Mixer (Plus a Quick Venue Update!)

Dear Lucas,

It was great running into you at the Chamber of Commerce coffee morning last month. As promised, I’m reaching out to formally invite you and a colleague to our Winter Small Business Networking Mixer, hosted by the Riverbend Business Alliance. We’re bringing together local contractors, tech founders, and retail owners for an evening of practical conversation, short roundtable discussions, and informal introductions.

The event is set for Thursday, January 28, from 5:30 PM to 8:00 PM. Originally, we had booked the mezzanine at the Downtown Arts Centre, but we just received notice that they’re closing early for emergency electrical work that week. Luckily, we managed to move everything just two blocks away to the Cedar Room at the Heritage Hotel (315 Ross Street). Parking is free in the rear lot after 5:00 PM, though spaces fill up quickly, so carpooling is a good idea.

In addition to light appetizers and a cash bar, we’re running a two-minute spotlight segment where five local business owners can briefly pitch what they do and share what kind of partnerships they’re looking for this year. One of our confirmed speakers had to cancel yesterday due to a family emergency, so we suddenly have one open slot left. Given how much interest there was in your custom fabrication work at the coffee morning, I’d love to reserve that spot for you—no slides needed, just a quick introduction.

Tickets are $25 per person for non-members and free for Alliance members (if you’d like to bring a colleague, their spot can be billed at the member rate as well). Please reply by January 19 to confirm whether you’re coming, let me know if you want the spotlight slot, and share any dietary needs.

Looking forward to catching up and introducing you to a few great contacts!

Warm regards,
Natalie Grant
Events Director
Riverbend Business Alliance

---

Reply Email (Questions 7–11)
Subject: Re: Invitation: Central Alberta Small Business Mixer (Plus a Quick Venue Update!)

Hi Natalie,

Thanks so much for thinking of me—and for the heads-up about the venue change! It would have been pretty embarrassing to (7) ______ at the Arts Centre only to find the doors locked.

Count me in for January 28, and I’d like to bring my shop supervisor, Owen, along as well. As for the two-minute spotlight slot, I’ll gladly (8) ______ it. We’ve actually been looking to connect with local contractors who need small-batch aluminum parts, so the timing couldn’t be better. I’ll keep it short and (9) ______, just like you suggested.

One small wrinkle on our end: Owen has a late delivery scheduled that afternoon, so we might arrive around 5:45 PM instead of right at 5:30 PM. (10) ______, we shouldn’t miss the spotlight segment since that usually happens after everyone grabs a drink—right?

Neither of us has any dietary restrictions. Let me know if you need Owen’s full name for his (11) ______ ahead of time, and thanks again for organizing this!

Best,
Lucas Reid
Owner, Reid Precision Works`,
  questions: [
    {
      q: "1. What is the main purpose of Natalie’s email?",
      options: [
        "To ask Lucas to sponsor the Heritage Hotel’s renovations",
        "To invite Lucas to a networking event, update the venue, and offer a speaking slot",
        "To cancel the Winter Small Business Networking Mixer due to electrical work",
        "To recruit Lucas as the new Events Director for the Alliance"
      ],
      correct: 1
    },
    {
      q: "2. Why was the event moved to the Heritage Hotel?",
      options: [
        "The Downtown Arts Centre became too expensive to rent",
        "More people registered than the mezzanine could hold",
        "The original venue is closing early for urgent electrical repairs",
        "Attendees preferred a location with free daytime parking"
      ],
      correct: 2
    },
    {
      q: "3. What opportunity opened up because of a last-minute cancellation?",
      options: [
        "A free membership with the Riverbend Business Alliance",
        "A private booth to display physical products",
        "A two-minute slot to introduce a business to the group",
        "A chance to cater appetizers for the evening"
      ],
      correct: 2
    },
    {
      q: "4. What does Natalie suggest about parking at the Cedar Room?",
      options: [
        "It is free in the back lot after 5:00 PM, but limited",
        "Only Alliance members are allowed to park on Ross Street",
        "Guests must pay $25 for overnight hotel parking",
        "There is no parking anywhere near the Heritage Hotel"
      ],
      correct: 0
    },
    {
      q: "5. According to the email, how much would Lucas’s colleague pay if Lucas is an Alliance member?",
      options: [
        "$25 per person",
        "Free of charge",
        "Half of the non-member price",
        "Only the cost of appetizers"
      ],
      correct: 1
    },
    {
      q: "6. The phrase \"catching up\" in the final paragraph is closest in meaning to:",
      options: [
        "Arguing about past business deals",
        "Talking again to hear each other’s latest news",
        "Leaving an event before it finishes",
        "Submitting an application before a deadline"
      ],
      correct: 1
    },
    {
      q: "7. It would have been pretty embarrassing to (7) ______ at the Arts Centre only to find the doors locked.",
      options: [
        "show up",
        "call off",
        "drop out",
        "hold back"
      ],
      correct: 0
    },
    {
      q: "8. As for the two-minute spotlight slot, I’ll gladly (8) ______ it.",
      options: [
        "refuse",
        "grab",
        "delay",
        "miss"
      ],
      correct: 1
    },
    {
      q: "9. I’ll keep it short and (9) ______, just like you suggested.",
      options: [
        "complicated",
        "noisy",
        "to the point",
        "off topic"
      ],
      correct: 2
    },
    {
      q: "10. (10) ______, we shouldn’t miss the spotlight segment since that usually happens after everyone grabs a drink—right?",
      options: [
        "Unfortunately",
        "Fortunately",
        "Hopefully",
        "Suddenly"
      ],
      correct: 2
    },
    {
      q: "11. Let me know if you need Owen’s full name for his (11) ______ ahead of time...",
      options: [
        "name tag",
        "business loan",
        "parking ticket",
        "invoice"
      ],
      correct: 0
    }
  ]
},
{
  id: "t3",
  title: "Urgent Request: Booth B-14 Relocation – Prairie Tech & Manufacturing Expo",
  body: `Subject: Urgent Request: Booth B-14 Relocation – Prairie Tech & Manufacturing Expo

Dear Mr. Novak,

I hope preparations for next month’s Prairie Tech & Manufacturing Expo (March 12–14) are coming along smoothly. I’m writing on behalf of Northern Edge Precision, a confirmed exhibitor, to request an urgent relocation of our assigned space (Booth B-14) before the final exhibitor directory goes to print on Friday, February 26.

When we registered back in October, we chose Booth B-14 specifically because the preliminary floor plan placed it near the quiet East Atrium, right beside the hospitality lounge. However, after downloading yesterday’s revised floor plan, we noticed two major issues that could seriously affect our setup. First, the Live Industrial Demo Zone now appears directly across the aisle from us. Since we’re showcasing delicate optical sensors and running voice-guided demos on three touchscreen kiosks, constant noise from cutting tools and compressors would make it nearly impossible for visitors to hear us—not to mention the dust risk to our equipment.

To make matters worse, our main regional competitor, Apex Sensing Corp., has been assigned to Booth B-12, right next door. Having both companies share a divider wall puts everyone in an awkward spot and isn’t what we expected when we paid for a premium location.

I checked the interactive map this morning and saw that Booth D-08 (a corner unit near the main seminar hallway) still shows as available. Could we transfer our booking there instead? We’re bringing an oversized wooden display crate that needs extra clearance during load-in, so a corner spot would make Thursday afternoon’s setup much safer and faster. Also, since we’ve already paid for a 20-amp electrical drop and high-speed wired internet at B-14, we’d need confirmation that those utilities can be moved without an extra re-wiring fee.

I know how hectic things get this close to the show, so I really appreciate your help finding a workable solution.

Best regards,
Claire Tremblay
Events & Marketing Director
Northern Edge Precision
(780) 555-0137

---

Reply Email (Questions 7–11)
Subject: Re: Urgent Request: Booth B-14 Relocation – Prairie Tech & Manufacturing Expo

Hi Claire,

Thank you for flagging those details so quickly—I completely understand your concerns about both the noise and sharing a wall with a direct competitor.

First, I can (7) ______ about the Live Industrial Demo Zone. It turns out our graphic designer accidentally uploaded an outdated draft layer in yesterday’s PDF. The demo area is actually staying in Hall C (far south end), behind two sound-insulated partitions, so noise and dust won’t be an issue in the B-section at all. We’ll be sending out a corrected map later this afternoon.

Still, your point about Apex Sensing Corp. at B-12 is completely valid. We normally keep competing vendors at least one aisle apart, and somehow that (8) ______ when they upgraded their package last week. I’m happy to move you away from them at no extra charge.

Unfortunately, Booth D-08 is no longer open—a local robotics startup (9) ______ late last night, and the online portal hasn’t refreshed yet. On top of that, facilities let us know this morning that a scissor lift will be parked near the D-aisle until Thursday noon for an overhead sprinkler inspection, which would get in the way of your oversized crate.

Instead, I can hold either of these alternatives until Wednesday, February 24, at 5:00 PM:

Booth A-04 (Corner unit near the main entrance & coffee bar): Strong foot traffic and easy load-in straight from Loading Bay 2. The only (10) ______ is that it’s 2 feet shallower (10'×8' instead of 10'×10'), though I can waive the utility transfer fees.

Booth E-16 (Inside the quiet Innovation Pavilion): Full 10'×10' footprint with no heavy-equipment neighbours, right beside the keynote check-in desk. Your existing 20-amp power drop and wired internet transfer seamlessly here, though load-in requires using Freight Elevator B instead of the main bay.

Please let me know which option works best before Wednesday evening, and I’ll update your exhibitor badge packet and utility work order (11) ______.

Best regards,
Martin Novak
Lead Trade Show Coordinator
Prairie Tech & Manufacturing Expo
(780) 555-0194`,
  questions: [
    {
      q: "1. Why is Claire requesting an urgent change before February 26?",
      options: [
        "Her company wants to withdraw from the expo completely",
        "The final exhibitor directory is being printed on that date",
        "She needs to pay for her booth before registration closes",
        "Her optical sensors have not been delivered yet"
      ],
      correct: 1
    },
    {
      q: "2. According to the revised floor plan Claire saw, what problem would the Live Industrial Demo Zone cause?",
      options: [
        "It would block visitors from finding the hospitality lounge",
        "It would require Northern Edge Precision to bring extra compressors",
        "Noise and dust from nearby equipment would disrupt her team’s demos and threaten their sensors",
        "Her team would have to share their touchscreen kiosks with other exhibitors"
      ],
      correct: 2
    },
    {
      q: "3. What second concern does Claire raise about Booth B-14?",
      options: [
        "It is located too far from the main entrance",
        "It lacks access to a 20-amp electrical drop",
        "Her direct competitor is placed directly beside her booth",
        "The divider wall between booths has been removed"
      ],
      correct: 2
    },
    {
      q: "4. Why does Claire prefer Booth D-08?",
      options: [
        "It is closer to Apex Sensing Corp.",
        "It comes with free high-speed wired internet",
        "It is a corner booth that allows easier load-in for a large wooden crate",
        "It is inside the soundproof seminar hallway"
      ],
      correct: 2
    },
    {
      q: "5. What does Claire ask to confirm regarding utilities?",
      options: [
        "That they can be transferred from B-14 without an additional re-wiring fee",
        "That Northern Edge Precision can upgrade to a 40-amp connection",
        "That the organizers will reimburse her original internet payment",
        "That utilities will be installed by Thursday morning instead of afternoon"
      ],
      correct: 0
    },
    {
      q: "6. The phrase \"put everyone in an awkward spot\" in paragraph 3 is closest in meaning to:",
      options: [
        "Make the booths smaller than promised",
        "Create an uncomfortable situation for both companies",
        "Delay the delivery of display equipment",
        "Move the exhibitors to a darker corner of the hall"
      ],
      correct: 1
    },
    {
      q: "7. First, I can (7) ______ about the Live Industrial Demo Zone.",
      options: [
        "make things worse",
        "put your mind at ease",
        "cancel your booking",
        "take the blame"
      ],
      correct: 1
    },
    {
      q: "8. ...and somehow that (8) ______ when they upgraded their package last week.",
      options: [
        "paid off",
        "stood out",
        "slipped through the cracks",
        "went as planned"
      ],
      correct: 2
    },
    {
      q: "9. ...a local robotics startup (9) ______ late last night, and the online portal hasn’t refreshed yet.",
      options: [
        "snapped it up",
        "turned it down",
        "gave it away",
        "put it off"
      ],
      correct: 0
    },
    {
      q: "10. The only (10) ______ is that it’s 2 feet shallower (10'×8' instead of 10'×10')...",
      options: [
        "bonus",
        "catch",
        "rumour",
        "discount"
      ],
      correct: 1
    },
    {
      q: "11. ...and I’ll update your exhibitor badge packet and utility work order (11) ______.",
      options: [
        "last month",
        "on occasion",
        "right away",
        "by accident"
      ],
      correct: 2
    }
  ]
},
{
  id: "t4",
  title: "Quick Update About Next Week’s Pet Care Swap (Milo!)",
  body: `Subject: Quick Update About Next Week’s Pet Care Swap (Milo!)

Hi Lauren,

I hope your packing for the trip to Victoria is going smoothly! I’m writing to double-check the details for our pet care exchange next week while you’re away from Thursday, January 14, through Sunday, January 17—especially since an unexpected curveball just came up on my end that I want to be upfront about.

My sister called me late last night in a bit of a panic. She has to fly out to Winnipeg early Friday morning for a work emergency, and her regular dog sitter came down with the flu. She asked if I could watch her four-month-old golden retriever puppy, Biscuit, over that exact same weekend. Since she has no one else in town, I agreed to help out—but I immediately thought of Milo and how cautious he usually is around loud noises and unfamiliar animals.

Here’s my plan to keep things stress-free for him: I’ve already put up a tall pressure-mounted gate at the bottom of the stairs, and Biscuit will stay strictly in our main-floor kitchen and backyard during the day. That leaves the entire quiet upstairs—including the sunny guest bedroom where Milo loves to nap—completely dog-free. Still, since Milo tends to prefer his own territory, would you feel more comfortable having me keep him at your house instead and just popping over three times a day for feeding, litter box duty, and evening playtime?

On top of that, I remembered something from our last swap in October: the spare key you gave me stayed in my winter coat pocket, and I’m pretty sure my wife sent that coat to the dry cleaner last month without checking. I haven’t been able to turn it up in the mudroom drawer yet. If I still can’t find it by Tuesday evening, is there a backup key or lockbox code I should use?

Finally, could you confirm whether Milo is still eating the same salmon wet food twice a day, or if the vet switched him to a prescription diet after his autumn checkup? I want to make sure everything is lined up before you head to the airport!

Best,
Jason Park
(403) 555-0128

---

Reply Email (Questions 7–11)
Subject: Re: Quick Update About Next Week’s Pet Care Swap (Milo!)

Hi Jason,

First of all, thanks so much for being honest and giving me a heads-up right away—you definitely don’t need to worry about Biscuit! You’ll probably laugh when I tell you this, but Milo actually lived with my parents’ bouncy golden retriever for the first two years of his life. He acts shy when strangers ring the doorbell or the vacuum runs, yet strangely enough, he’s usually (7) ______ by gentle dogs.

That said, moving him into a new house with a four-month-old puppy might still be overwhelming for just four days. Keeping Milo here at my place and dropping by three times a day would honestly be the easiest and safest option—especially since you’ll already (8) ______ chasing a puppy around!

I actually have a small scheduling twist on my end, too. The airline emailed this morning to say my Sunday afternoon return flight was cancelled due to aircraft maintenance, and they automatically rebooked me for Monday, January 18, landing at 10:30 PM. Any chance you could fit in one extra evening visit on Monday? If your schedule is tight, no problem—I can ask my downstairs tenant, Ben, to (9) ______ just that final feeding.

As for the missing key, don’t sweat it! I replaced the front deadbolt with a keypad lock two weeks ago after the old cylinder froze solid during a cold snap. Since the battery drains fast in freezing weather, I also tucked a brass key inside the magnetic lockbox behind the blue ceramic planter on the porch. I’ll text you both codes on Wednesday night.

Milo is still on his regular salmon wet food (half a can at 7:30 AM and half at 6:00 PM), plus a scoop of dry kibble in the puzzle feeder. Quick tip: if you walk in and can’t find him anywhere, (10) ______—his new favourite hiding spot is inside the wicker laundry hamper in the bathroom!

To (11) ______ the extra Monday visit (and the last-minute puppy juggling act), I’d be happy to cover an extra weekend of dog-walking for Max in February. Let me know if Monday works, and I’ll leave the vet’s contact sheet on the kitchen counter.

Thanks a million, Jason!

Lauren Reid
(403) 555-0175`,
  questions: [
    {
      q: "1. Why is Jason contacting Lauren before her trip?",
      options: [
        "To cancel the pet care exchange for next weekend",
        "To confirm arrangements and share a few unexpected complications",
        "To ask Lauren to watch his sister’s puppy in Victoria",
        "To let Lauren know that Milo got sick after his autumn checkup"
      ],
      correct: 1
    },
    {
      q: "2. Why will Jason be looking after Biscuit?",
      options: [
        "His sister is going on a planned vacation to Winnipeg",
        "Biscuit needs to be separated from Jason’s own dog, Max",
        "His sister has a work emergency and her dog sitter is ill",
        "Lauren asked him to socialize Milo with a young puppy"
      ],
      correct: 2
    },
    {
      q: "3. How does Jason plan to keep Biscuit away from the upstairs if Milo stays at his house?",
      options: [
        "By keeping Biscuit inside a crate all weekend",
        "By installing a tall pressure-mounted gate at the bottom of the stairs",
        "By having his wife watch Biscuit in the backyard overnight",
        "By leaving Milo in the mudroom during the day"
      ],
      correct: 1
    },
    {
      q: "4. What likely happened to Lauren’s spare key from October?",
      options: [
        "Jason accidentally dropped it in Lauren’s backyard",
        "It was probably left inside a winter coat taken to the dry cleaner",
        "Jason’s sister borrowed it to enter the house early",
        "It got stuck in the front deadbolt during a cold snap"
      ],
      correct: 1
    },
    {
      q: "5. What alternative arrangement does Jason offer for Milo?",
      options: [
        "Leaving Milo at his own house and checking on him three times a day",
        "Dropping Milo off at the veterinary clinic until Sunday",
        "Asking Lauren’s neighbours to take Milo upstairs",
        "Sending Milo to Winnipeg with Jason’s sister"
      ],
      correct: 0
    },
    {
      q: "6. The phrase \"an unexpected curveball\" in paragraph 1 is closest in meaning to:",
      options: [
        "A helpful suggestion from a neighbour",
        "A surprising and inconvenient problem",
        "A sports game scheduled for the weekend",
        "A routine errand before a trip"
      ],
      correct: 1
    },
    {
      q: "7. He acts shy when strangers ring the doorbell or the vacuum runs, yet strangely enough, he’s usually (7) ______ by gentle dogs.",
      options: [
        "terrified",
        "unfazed",
        "annoyed",
        "confused"
      ],
      correct: 1
    },
    {
      q: "8. ...especially since you’ll already (8) ______ chasing a puppy around!",
      options: [
        "have your hands full",
        "call it a day",
        "keep a low profile",
        "lose your temper"
      ],
      correct: 0
    },
    {
      q: "9. ...I can ask my downstairs tenant, Ben, to (9) ______ just that final feeding.",
      options: [
        "put off",
        "cover",
        "avoid",
        "cancel"
      ],
      correct: 1
    },
    {
      q: "10. Quick tip: if you walk in and can’t find him anywhere, (10) ______—his new favourite hiding spot is inside the wicker laundry hamper in the bathroom!",
      options: [
        "call the vet",
        "lock the door",
        "don’t panic",
        "grab a leash"
      ],
      correct: 2
    },
    {
      q: "11. To (11) ______ the extra Monday visit (and the last-minute puppy juggling act), I’d be happy to cover an extra weekend of dog-walking for Max in February.",
      options: [
        "make up for",
        "run out of",
        "look down on",
        "give up on"
      ],
      correct: 0
    }
  ]
},
 {
  id: "t5",
  title: "Membership Inquiry – Winter Season & Equipment Questions",
  body: `Subject: Membership Inquiry – Winter Season & Equipment Questions

Dear Ms. Kowalski,

I came across a poster for the Riverbend Shutterbugs Photography Club on the bulletin board at the public library last week, and I’m very interested in joining for the upcoming winter season. Before I submit the $65 annual membership form, I have a few quick questions—along with one slightly unusual situation I wanted to check on first.

I’ve been taking photos casually for about three years, mostly landscapes and street scenes around town. Back in September, I inherited my grandfather’s old 35mm manual film camera (a Pentax K1000) along with a box of expired black-and-white film rolls. I also picked up a secondhand digital mirrorless camera last month to practice with, so I’ve been bouncing between both formats. Since your poster mentioned that the club focuses on “digital workflow and editing nights,” I wanted to make sure film shooters are welcome—and that I wouldn’t feel out of place bringing negatives and printed snapshots instead of Lightroom files.

I also noticed on your website that bi-weekly critiques take place on Tuesday evenings from 7:00 to 9:00 PM at the Cedarbrook Community Hall. I normally finish my late shift at 6:45 PM across town, which means I might occasionally slip in ten or fifteen minutes late. Would that disrupt the photo critique sessions?

Finally, the poster mentioned an annual “Winter Glow” charity photo exhibition in late February. Even though I’d be brand new to the club, I’d love to know whether first-year members can submit a print or help out behind the scenes with framing and setup. I have plenty of spare time on weekends and would gladly volunteer to get to know the group faster.

Thank you for your time, and I look forward to hearing from you!

Best regards,
Trevor Lin
(403) 555-0146

---

Reply Email (Questions 7–11)
Subject: Re: Membership Inquiry – Winter Season & Equipment Questions

Hi Trevor,

Welcome! We’re always thrilled to hear from new photographers—and you definitely wouldn’t feel out of place with a Pentax K1000. In fact, there’s a fun coincidence you’ll enjoy: over the past year, nearly a third of our digital regulars caught the “analog bug” and started (7) ______ vintage film cameras. Our club president just secured a grant last month to reopen the tiny basement darkroom at our meeting venue, so we’re launching a monthly film-developing and contact-sheet workshop in January. (Just a heads-up: expired film can give unpredictable results, so bring one fresh roll along to your first workshop (8) ______!)

As for the schedule and location, I’m glad you checked with me—our website is slightly out of date because our volunteer webmaster has been travelling for work. Starting January 12, we’re officially moving meetings to Wednesday evenings (7:00 to 9:00 PM) at the Heritage Arts Centre (Room 204, 512 River Street), right across from the train bridge. Hopefully, Wednesday makes your commute much easier! Even if you do ever sneak in ten minutes late, it’s totally fine—we spend the first fifteen minutes grabbing coffee, chatting, and pinning prints onto the display boards before any critiques begin.

Regarding the “Winter Glow” charity exhibition, not only are new members welcome to submit, we also created a dedicated “First Frame” category specifically for anyone who joined within the past six months. Submissions are (9) ______ at two matted 8"×10" prints per person, and the deadline is February 5. We’d also gratefully accept your help setting up display lighting the Saturday before the opening!

If you’d like to (10) ______ before paying the $65 fee, feel free to drop in as a free guest at our casual New Year’s Kickoff & Photo Walk this coming Saturday, January 9, at 10:00 AM, meeting outside the downtown bakery on Main Street. Bring whichever camera you feel like carrying—and dress warmly!

Let me know if you’d like me to (11) ______ for the walk or send over the updated digital registration form.

Warm regards,
Nadia Kowalski
Membership Coordinator
Riverbend Shutterbugs Photography Club
(403) 555-0182`,
  questions: [
    {
      q: "1. What is the main purpose of Trevor’s email?",
      options: [
        "To apply for a volunteer coordinator role at the library",
        "To ask questions about membership, equipment, and meetings before joining",
        "To sell his grandfather’s vintage Pentax K1000 camera to a club member",
        "To submit his black-and-white prints for the “Winter Glow” exhibition"
      ],
      correct: 1
    },
    {
      q: "2. Why is Trevor unsure about bringing his film camera to club meetings?",
      options: [
        "He does not know how to load black-and-white film",
        "The club poster emphasized digital editing rather than film photography",
        "His secondhand mirrorless camera is currently broken",
        "The club charges an extra fee for film photographers"
      ],
      correct: 1
    },
    {
      q: "3. Why might Trevor sometimes arrive late to the Tuesday meetings?",
      options: [
        "He takes a photography class at the library until 7:00 PM",
        "Public transit does not run to Cedarbrook Community Hall after 6:00 PM",
        "His work shift ends at 6:45 PM on the other side of town",
        "He needs extra time to develop his film rolls before each session"
      ],
      correct: 2
    },
    {
      q: "4. What did Trevor ask regarding the “Winter Glow” charity exhibition?",
      options: [
        "Whether he can buy tickets in advance for his family",
        "Whether new members may submit work or assist with setup",
        "Whether the club provides free framing for expired film prints",
        "Whether the exhibition has been moved to late March"
      ],
      correct: 1
    },
    {
      q: "5. Which statement about Trevor’s photography experience is TRUE?",
      options: [
        "He has been working as a professional portrait photographer for three years",
        "He has only ever used digital mirrorless cameras",
        "He currently uses both a vintage film camera and a digital camera",
        "He inherited a collection of Lightroom presets from his grandfather"
      ],
      correct: 2
    },
    {
      q: "6. The phrase \"feel out of place\" in paragraph 2 is closest in meaning to:",
      options: [
        "Feel uncomfortable because you don’t fit in",
        "Get lost trying to find the meeting room",
        "Run out of film during an event",
        "Forget to bring your membership form"
      ],
      correct: 0
    },
    {
      q: "7. ...nearly a third of our digital regulars caught the “analog bug” and started (7) ______ vintage film cameras.",
      options: [
        "throwing away",
        "dusting off",
        "turning down",
        "breaking up"
      ],
      correct: 1
    },
    {
      q: "8. ...bring one fresh roll along to your first workshop (8) ______!",
      options: [
        "just in case",
        "by mistake",
        "on purpose",
        "out of order"
      ],
      correct: 0
    },
    {
      q: "9. Submissions are (9) ______ at two matted 8\"×10\" prints per person, and the deadline is February 5.",
      options: [
        "increased",
        "ignored",
        "capped",
        "borrowed"
      ],
      correct: 2
    },
    {
      q: "10. If you’d like to (10) ______ before paying the $65 fee, feel free to drop in as a free guest...",
      options: [
        "test the waters",
        "call it a day",
        "lose track of time",
        "change your mind"
      ],
      correct: 0
    },
    {
      q: "11. Let me know if you’d like me to (11) ______ for the walk or send over the updated digital registration form.",
      options: [
        "cancel your spot",
        "save you a spot",
        "charge you twice",
        "move the date"
      ],
      correct: 1
    }
  ]
},
{
  id: "t6",
  title: "A Secret Hidden in a Piano",
  body: `Subject: You won't believe what was hidden in my new piano

Hi Hannah,

Sit down before you read this, because I'm still shaking my head.

Last Saturday I went to an estate sale in Red Deer, mostly to look for a bookshelf. Instead, I came home with an old upright piano. The family wanted everything gone by Sunday, so they let it go for $150. My neighbours helped me carry it into the garage.

On Sunday morning I was cleaning the keys when I noticed an envelope taped to the underside of the lid. Inside were a small brass key and a note in neat handwriting: "For whoever loves this piano enough to look closer." There was also a ticket stub from a jazz concert in Edmonton in 1974.

I couldn't stop thinking about it, so on Monday I took the key to my bank. The teller recognized it immediately. It belongs to a safety deposit box at a branch downtown, registered to someone named Eleanor Voss. The manager couldn't tell me anything else, but she gave me the phone number of the lawyer handling Ms. Voss's estate.

Here's where it gets stranger. The lawyer told me Eleanor Voss was a well-known jazz pianist in the 1970s who suddenly disappeared from public life in 1984. She died last year and apparently had no family. The lawyer has been trying to open the box for months, but the bank requires the key, and nobody could find it. He has booked a meeting at the bank this Thursday at 10:00 a.m. and asked me to attend, since I'm now the person holding it.

To complicate things, a man phoned me on Tuesday offering $3,000 for the piano, no questions asked. I never told anyone I owned it, so I have no idea how he got my number.

I have two favours to ask. Could you lend me your truck on Wednesday evening so I can move the piano to a storage unit until this is sorted out? Also, you have access to the newspaper archive at your office. Would you mind searching for anything about Eleanor Voss?

Thanks so much,
Tom

---

Reply Email (Questions 7–11)
Subject: RE: You won't believe what was hidden in my new piano

Hi Tom,

This is the best email I've received all year! I read it twice at my desk and then made my coworkers read it too.

The truck is yours on Wednesday, but there's one (7) ______. My brother is moving apartments that night, so I need it back by 9:00 p.m. That should give you enough time if you load it right after work. I'd ask a neighbour to help you lift it again, because those old pianos (8) ______ a ton.

I also did the archive search during my lunch break, and I found something interesting. In 1983, a local paper wrote about Eleanor Voss recording an album with a small studio on Whyte Avenue. The article says the recording was never released and the master tapes were (9) ______ when the studio shut down. If whatever is in that box has anything to do with those tapes, it could be worth far more than a piano.

That makes me very suspicious of the man who called you. I'd say no to him, and I wouldn't tell him where the piano (10) ______. Also, ask the lawyer to put everything in writing before Thursday, including what happens to the contents of the box.

Unfortunately, I can't come on Thursday because I'm presenting at our quarterly meeting at 10:00. My brother Kamal is free all day, though, and he's very good at (11) ______ details. He'd be happy to go with you as a second witness.

Please send me a photo of the note and the ticket stub tonight. I'd like to show them to a friend at the university music library.

Hannah`,
  questions: [
    {
      q: "1. How much did Tom pay for the piano?",
      options: [
        "$3,000",
        "$150",
        "$1,500",
        "Nothing, it was a gift"
      ],
      correct: 1
    },
    {
      q: "2. Which item was NOT inside the envelope Tom found?",
      options: [
        "A small brass key",
        "A handwritten note",
        "A ticket stub from a concert",
        "A photograph of Eleanor Voss"
      ],
      correct: 3
    },
    {
      q: "3. What does the brass key open?",
      options: [
        "A door at the estate sale house",
        "A compartment inside the piano",
        "A safety deposit box at a downtown bank",
        "A storage unit in Red Deer"
      ],
      correct: 2
    },
    {
      q: "4. Why has the lawyer been unable to open the box for months?",
      options: [
        "The bank was closed for renovations",
        "Nobody could find the key",
        "Ms. Voss's family refused permission",
        "The manager lost the paperwork"
      ],
      correct: 1
    },
    {
      q: "5. When did Eleanor Voss disappear from public life?",
      options: [
        "In 1974",
        "In 1983",
        "Last year",
        "In 1984"
      ],
      correct: 3
    },
    {
      q: "6. The phrase \"no questions asked\" in paragraph 6 is closest in meaning to:",
      options: [
        "Without needing any explanation",
        "After a long discussion",
        "With a written guarantee",
        "Only if Tom agreed to a test"
      ],
      correct: 0
    },
    {
      q: "7. ...but there's one (7) ______.",
      options: [
        "surprise",
        "ticket",
        "condition",
        "receipt"
      ],
      correct: 2
    },
    {
      q: "8. ...because those old pianos (8) ______ a ton.",
      options: [
        "borrow",
        "weigh",
        "repair",
        "sound"
      ],
      correct: 1
    },
    {
      q: "9. ...the master tapes were (9) ______ when the studio shut down.",
      options: [
        "praised",
        "tuned",
        "borrowed",
        "lost"
      ],
      correct: 3
    },
    {
      q: "10. ...I wouldn't tell him where the piano (10) ______.",
      options: [
        "is",
        "are",
        "be",
        "been"
      ],
      correct: 0
    },
    {
      q: "11. ...he's very good at (11) ______ details.",
      options: [
        "forgetting",
        "ignoring",
        "noticing",
        "hiding"
      ],
      correct: 2
    }
  ]
},
 {
  id: "t7",
  title: "A Theft at the Theatre",
  body: `Subject: Someone is stealing from the theatre (and I think I know who)

Hi Owen,

I know we haven't talked since the summer, but you're the only person I trust with this, so please keep it between us.

You remember that I volunteer as the props manager at the Riverside Community Theatre. For the past month, small items have been disappearing from the storage room: a silver candlestick, a leather-bound book, and last week, the antique pocket watch we use in our Christmas production. The board assumed that we were just misplacing things, but I kept a careful inventory, and I'm certain they were taken.

So I set a trap. On Monday, I marked the remaining valuable items with an invisible ink pen that glows under ultraviolet light. Then on Wednesday I visited three pawn shops downtown with a small UV flashlight. At the second one, I spotted a faint glow on a brass compass that had been on our shelf only days earlier. The owner showed me the sales record, and the seller had signed in as Walter Dunmore, our volunteer treasurer for the past eleven years!

I could hardly believe it. Walter is the last person I would suspect. He is the one who always stays late to lock up, so he has a key to the storage room. However, when I confronted him quietly after rehearsal, he looked genuinely shocked and said he was in Vancouver visiting his sister on the day the compass was sold. He even showed me a boarding pass.

Now I don't know what to think. The theatre has a single security camera pointed at the storage room door, and I have a copy of last Friday's footage on a USB drive. I can see someone in a grey coat taking a box out of the room at 9:40 p.m., but the face is hidden. I've watched it twenty times, and I can't tell who it is.

You work in IT, so could you look at the video and see if you can find anything I missed? I'd also be grateful if you could cover my shift at the box office this Friday, because I want to go to the police station that afternoon.

The gala is on Saturday night, and we absolutely cannot lose the pocket watch before then.

Thank you,
Leila

---

Reply Email (Questions 7–11)
Subject: RE: Someone is stealing from the theatre (and I think I know who)

Hi Leila,

Of course I'll help. This is far more (7) ______ than anything I've worked on at the office this year.

I looked at the footage last night, and I found something strange. The timestamp in the corner says Friday, but the file information says it was recorded on Thursday. It turns out that your camera's clock is exactly one day (8) ______. That means the person in the grey coat wasn't there on Friday. It was Thursday at 9:40 p.m. Walter's boarding pass shows he flew out on Thursday morning, so he couldn't have been in the building at all.

There's something else, too. At the very end of the video, the person adjusts the coat sleeve with their left hand while holding the box in their right. I checked the photos from your fall fundraiser on the theatre's website, and Walter is clearly left-handed, which actually fits, but he wears a navy jacket in every photo. I think someone borrowed or (9) ______ his look to make him the suspect. Who else has access to the storage room keys, and who might want you to blame Walter?

Unfortunately, I can't cover your Friday shift. I'm driving my parents to the airport that afternoon, and I won't be back until six. Maybe you could ask Camille, who works with you on weekends.

My advice is to go to the police on Friday, as you planned, and bring the USB drive along with the pawn shop receipt. Also, ask the pawn shop owner to hold the compass and anything else that glows. Most shops keep items for thirty days before (10) ______ them, so there's no need to buy anything back yet.

Don't tell anyone else about the camera clock (11) ______ the police have seen the footage.

Owen`,
  questions: [
    {
      q: "1. How long have items been disappearing from the storage room?",
      options: [
        "For about a week",
        "Since the summer",
        "For the past month",
        "Since last Christmas"
      ],
      correct: 2
    },
    {
      q: "2. Which item went missing most recently?",
      options: [
        "A silver candlestick",
        "A leather-bound book",
        "A brass compass",
        "An antique pocket watch"
      ],
      correct: 3
    },
    {
      q: "3. How long has Walter Dunmore been the theatre's treasurer?",
      options: [
        "Eleven years",
        "One year",
        "Since the summer",
        "Thirty years"
      ],
      correct: 0
    },
    {
      q: "4. Why does Walter have a key to the storage room?",
      options: [
        "He is the props manager",
        "He owns the building",
        "He always stays late to lock up",
        "He works at the box office"
      ],
      correct: 2
    },
    {
      q: "5. What can Leila see in the security footage?",
      options: [
        "Walter carrying the compass",
        "A person in a grey coat carrying a box, face hidden",
        "A group of volunteers leaving together",
        "An empty room with the door open"
      ],
      correct: 1
    },
    {
      q: "6. The phrase \"set a trap\" in paragraph 3 is closest in meaning to:",
      options: [
        "Hid an item to surprise a friend",
        "Locked the storage room",
        "Prepared a plan to catch someone",
        "Asked the board for help"
      ],
      correct: 2
    },
    {
      q: "7. This is far more (7) ______ than anything I've worked on at the office this year.",
      options: [
        "expensive",
        "sudden",
        "careful",
        "exciting"
      ],
      correct: 3
    },
    {
      q: "8. ...your camera's clock is exactly one day (8) ______.",
      options: [
        "ahead",
        "behind",
        "apart",
        "away"
      ],
      correct: 0
    },
    {
      q: "9. I think someone borrowed or (9) ______ his look to make him the suspect.",
      options: [
        "forgot",
        "sold",
        "copied",
        "cleaned"
      ],
      correct: 2
    },
    {
      q: "10. Most shops keep items for thirty days before (10) ______ them.",
      options: [
        "reselling",
        "announcing",
        "thanking",
        "locking"
      ],
      correct: 0
    },
    {
      q: "11. Don't tell anyone else about the camera clock (11) ______ the police have seen the footage.",
      options: [
        "because",
        "until",
        "unless",
        "although"
      ],
      correct: 1
    }
  ]
},
{
  id: "t8",
  title: "A Stolen Painting and an Anonymous Tip",
  body: `Subject: My first big case (and I'm completely stuck)

Hi Sam,

I hope Calgary has been treating you well since your transfer. I wish you were still at our station, because I could really use your help.

Last Sunday morning, the owner of the Lakeview Art Gallery, Mrs. Fontaine, called us to report that a small oil painting, a landscape worth about $40,000, had disappeared overnight. Since I'm the only constable at the station with experience in property crime, my sergeant gave me the case. This is the first time I've led an investigation on my own, so I'm a bit nervous.

At first, it looked simple. The back door had been forced open, and there was a muddy boot print on the floor, size seven. The night guard, Mr. Calder, said he had been making his rounds and heard nothing. But here is the first strange thing: the gallery's alarm system was switched off at 11:15 p.m., and nobody has been able to explain who did it. The code is known to only three people: Mrs. Fontaine, Mr. Calder, and her nephew Julian, who manages the gift shop.

Mr. Calder is an obvious suspect, but I'm not convinced. He wears size eleven boots, and he has worked there for fifteen years without a single complaint. Mrs. Fontaine was in Toronto at a conference, and I confirmed it with the hotel. Julian says he was at home, but he lives alone, so nobody can support his story.

Then, on Tuesday, I received an anonymous phone call from a man who said, "Check who raised the insurance." I looked into it, and Mrs. Fontaine increased the painting's coverage by $15,000 just ten days before the break-in. When I asked her about it, she said that she had been advised to do so by Julian.

I don't want to jump to conclusions, but I can't ignore it. Could you search the national database for stolen art and see if the painting has appeared anywhere? You have access to it, and I don't. I'd also like to ask whether you could trade shifts with me on Friday, because I have an appointment with the insurance investigator in the morning.

Thanks for anything you can do,
Ingrid

---

Reply Email (Questions 7–11)
Subject: RE: My first big case (and I'm completely stuck)

Hi Ingrid,

It was great to hear from you, and congratulations on your first case. You sound like you're (7) ______ it well.

I'm sorry, but I can't trade shifts with you on Friday. I've been called to testify in court that morning, and I don't know how long it will take. Maybe you could ask Constable Bergeron, who owes you a favour from the holiday party.

On the database, I did the search over my lunch break, and I found a lead. I didn't find the painting, but a landscape matching your description was listed on an online auction site, based in Montreal, on Monday. The title was changed, and the photo was (8) ______ to hide the frame, but the brushwork is identical. The seller's account was created last week, and the email address attached to it contains Julian's last name.

Don't call him yet. An email address alone isn't (9) ______, and if he is warned, the painting could disappear. The auction closes on Friday at noon, so you have very little (10) ______. I'd suggest speaking to your sergeant today about contacting the Montreal police and the auction company. They can freeze the listing and release the seller's details, but only with the proper paperwork.

One more thing: that anonymous caller worries me. Whoever it was knew about the insurance, and that isn't common knowledge. It might be a former employee, or someone who wants Julian caught, or someone who wants you to chase the wrong person. Keep a record of the number he called from.

Finally, apologize to Mr. Calder for the suspicion before the news leaks. A guard with fifteen years of loyal (11) ______ deserves that.

Good luck, and keep me posted,
Sam`,
  questions: [
    {
      q: "1. About how much was the stolen painting worth?",
      options: [
        "$15,000",
        "$4,000",
        "$400,000",
        "$40,000"
      ],
      correct: 3
    },
    {
      q: "2. What was found on the floor of the gallery?",
      options: [
        "A broken lock",
        "A dropped key",
        "A muddy boot print",
        "A torn glove"
      ],
      correct: 2
    },
    {
      q: "3. Where was Mrs. Fontaine when the painting disappeared?",
      options: [
        "At a conference in Toronto",
        "At home in bed",
        "In the gift shop",
        "On holiday in Calgary"
      ],
      correct: 0
    },
    {
      q: "4. Who is Julian?",
      options: [
        "The night guard",
        "Mrs. Fontaine's nephew",
        "The insurance investigator",
        "A constable at the station"
      ],
      correct: 1
    },
    {
      q: "5. When was the painting's insurance coverage increased?",
      options: [
        "The morning after the theft",
        "Last year",
        "Ten days before the break-in",
        "On the day of the anonymous call"
      ],
      correct: 2
    },
    {
      q: "6. The phrase \"jump to conclusions\" in paragraph 6 is closest in meaning to:",
      options: [
        "Move to a new station",
        "Decide too quickly without enough evidence",
        "Ask the sergeant for permission",
        "Finish the case as soon as possible"
      ],
      correct: 1
    },
    {
      q: "7. You sound like you're (7) ______ it well.",
      options: [
        "handling",
        "losing",
        "dropping",
        "selling"
      ],
      correct: 0
    },
    {
      q: "8. ...the photo was (8) ______ to hide the frame.",
      options: [
        "framed",
        "cropped",
        "printed",
        "sold"
      ],
      correct: 1
    },
    {
      q: "9. An email address alone isn't (9) ______.",
      options: [
        "payment",
        "secret",
        "proof",
        "trouble"
      ],
      correct: 2
    },
    {
      q: "10. The auction closes on Friday at noon, so you have very little (10) ______.",
      options: [
        "space",
        "paper",
        "noise",
        "time"
      ],
      correct: 3
    },
    {
      q: "11. A guard with fifteen years of loyal (11) ______ deserves that.",
      options: [
        "travel",
        "service",
        "weather",
        "noise"
      ],
      correct: 1
    }
  ]
},
{
  id: "t9",
  title: "Urgent Security Concern: Suspicious Activity on the EduTrack Homework App",
  body: `Subject: Urgent Security Concern: Suspicious Activity on the EduTrack Homework App

Dear Mr. Chen,

I’m writing to report some very strange activity on my son Leo’s account with the school’s new EduTrack Pro homework app. When the district rolled out the platform last month, we were assured that student data would be strictly protected. Over the past three days, however, I’ve uncovered three clues that make me worry someone else has secretly accessed his profile—or that the app itself has been compromised.

First, on Tuesday, November 17, I received a push notification congratulating Leo for submitting his Grade 7 algebra quiz with a score of 98%. The problem? The app’s timestamp clearly showed 3:14 AM. That’s physically impossible in our house: I unplug our basement router every night at 10:00 PM, and Leo’s phone sleeps on the kitchen counter until morning.

Second, curious about what else might be in his account, I downloaded the PDF of a history summary marked “Submitted” under his name. Not only was it about an advanced topic his class hasn’t covered yet, but when I opened the document properties, the file’s metadata listed the original author as “K.V.”—initials that don’t match anyone in our family or Leo’s study group.

To top it all off, this morning I got an automated security alert asking me to approve a “New Co-Guardian Device” linked to an unfamiliar email address (vance.home@mail.ca). I declined the request and changed Leo’s password right away, yet the app still says a second device is “pending verification.”

Until your IT department confirms whether there’s a data breach or a hacker targeting student accounts, I’d prefer to pause Leo’s use of EduTrack Pro and have him hand in paper assignments instead. Could you please investigate the login records and let me know what you find before Friday, November 20?

Sincerely,
Hannah Morales
Parent of Leo Morales (Grade 7, Room 204)
(403) 555-0196

---

Reply Email (Questions 7–11)
Subject: Re: Urgent Security Concern: Suspicious Activity on the EduTrack Homework App

Dear Ms. Morales,

Thank you for bringing this to our attention right away—and honestly, your attention to detail rivaled our IT specialist’s! I spent the afternoon pulling server logs and cross-checking classroom sign-out sheets, and I’m relieved to say there has been (7) ______ or outside hacker. Still, we did uncover a surprisingly clever chain of coincidences behind all three clues.

Let’s start with the mysterious 3:14 AM math quiz. When our tech coordinator checked the EduTrack server logs, he discovered a software bug from Sunday night’s automatic update: the app briefly reset its display clock to UTC (Coordinated Universal Time), which runs seven hours ahead of our local time. That means Leo actually submitted his algebra quiz at 8:14 PM on Tuesday evening—right before your Wi-Fi curfew! (And yes, the 98% score is genuinely his; I verified his scratch work with his math teacher.)

As for the mystery PDF signed “K.V.” and the unfamiliar guardian email (vance.home@mail.ca), that turned into a real detective story. Our IP tracker showed the history file was uploaded from school-issued loaner tablet #19 rather than a home network. When I checked the media lab’s clipboard, I realized that both Leo and a Grade 11 student named Kira Vance checked out identical loaner tablets after school on Monday—and their protective black cases were completely unmarked. During the 4:00 PM fire drill, they set their tablets on the same hallway bench and (8) ______!

So when Kira opened her borrowed tablet at home to upload her senior history essay (“K.V.”), she was actually still signed into Leo’s auto-saved EduTrack session—and when her mother tried to pair her own phone to track Kira’s assignments, the guardian request (9) ______ in your inbox.

Here’s how we’re fixing everything right away:

Tomorrow morning (Thursday, November 19), please have Leo bring loaner tablet #19 to the main office before first bell so we can swap it back with Kira and (10) ______ both cached logins.

Our IT team has already manually cancelled the pending co-guardian request and is pushing out a patch tonight to restore the correct local time zone across all parent accounts.

Moving forward, we’re adding color-coded ID stickers to every loaner tablet and turning off the “stay logged in” option on shared devices.

Thanks again for investigating so carefully—you actually helped us catch the time-zone glitch before any other parents (11) ______! Please let me know if Leo’s account looks completely normal on your end tomorrow afternoon.

Warm regards,
David Chen
Vice Principal
Cedarbrook Middle & High School
(403) 555-0141`,
  questions: [
    {
      q: "1. What is the main purpose of Hannah’s email?",
      options: [
        "To ask the school to upgrade her basement Wi-Fi router",
        "To report suspicious account activity and request an investigation",
        "To complain that Leo’s math quiz was graded unfairly",
        "To permanently withdraw Leo from Cedarbrook Middle & High School"
      ],
      correct: 1
    },
    {
      q: "2. Why does Hannah find the 3:14 AM quiz submission impossible?",
      options: [
        "Leo had already finished the algebra quiz in class that morning",
        "The school district blocks logins after midnight",
        "The home internet is unplugged at 10:00 PM and Leo’s phone is left downstairs",
        "Leo forgot his password and could not log in all week"
      ],
      correct: 2
    },
    {
      q: "3. What was unusual about the “Submitted” history PDF in Leo’s account?",
      options: [
        "It was completely blank and had no filename",
        "It covered an advanced topic and listed unfamiliar author initials (“K.V.”)",
        "It was written in a language Leo does not speak",
        "It had already been deleted by the history teacher"
      ],
      correct: 1
    },
    {
      q: "4. What happened after Hannah declined the unfamiliar co-guardian request and changed Leo’s password?",
      options: [
        "The hacker locked her out of the account",
        "The school automatically suspended Leo’s profile",
        "The app still showed a second device as “pending verification”",
        "She received a phone call from vance.home@mail.ca"
      ],
      correct: 2
    },
    {
      q: "5. What does Hannah want Leo to do until the IT department investigates?",
      options: [
        "Switch to a different homework app on his phone",
        "Submit paper assignments instead of using EduTrack Pro",
        "Retake his Grade 7 algebra quiz in person",
        "Share his account with his study group for monitoring"
      ],
      correct: 1
    },
    {
      q: "6. The phrase \"has been compromised\" in paragraph 1 is closest in meaning to:",
      options: [
        "Has become slower than usual",
        "Has been hacked or had its security breached",
        "Has been updated to a newer version",
        "Has been replaced with a paper system"
      ],
      correct: 1
    },
    {
      q: "7. ...and I’m relieved to say there has been (7) ______ or outside hacker.",
      options: [
        "a major outage",
        "no data breach",
        "a stolen tablet",
        "an unpaid fee"
      ],
      correct: 1
    },
    {
      q: "8. During the 4:00 PM fire drill, they set their tablets on the same hallway bench and (8) ______!",
      options: [
        "accidentally swapped them",
        "left them outside",
        "dropped them down the stairs",
        "turned them in early"
      ],
      correct: 0
    },
    {
      q: "9. ...the guardian request (9) ______ in your inbox.",
      options: [
        "got lost",
        "landed straight",
        "was deleted",
        "remained hidden"
      ],
      correct: 1
    },
    {
      q: "10. ...so we can swap it back with Kira and (10) ______ both cached logins.",
      options: [
        "copy",
        "wipe",
        "share",
        "print"
      ],
      correct: 1
    },
    {
      q: "11. ...you actually helped us catch the time-zone glitch before any other parents (11) ______!",
      options: [
        "celebrated",
        "panicked",
        "registered",
        "graduated"
      ],
      correct: 1
    }
  ]
},
{
  id: "t10",
  title: "The Debate Over the Four-Day Work Week",
  body: `The traditional five-day work week has been standard in many countries for decades. Recently, however, a number of companies have tested a shorter schedule in which employees work four days a week while receiving the same pay. Supporters believe this model could improve both productivity and employee happiness.

In several trials, workers reported feeling less stressed and more satisfied with their lives. They said that the extra day off gave them time for appointments, family activities, and rest. Some managers also noticed that employees seemed more focused during working hours, perhaps because they wanted to finish their tasks on time.

Despite these positive reports, the idea is not suitable for every business. A hospital or a restaurant, for example, must stay open every day, so scheduling shorter weeks can be complicated. In some jobs, customers expect service at all times, and fewer working days may require hiring additional staff.

Critics also worry that employees might feel pressure to complete five days of work in four. If workers are expected to do the same amount of work in less time, the benefits of the shorter week could disappear. Some employees may end up working longer hours on the remaining days, which can be tiring.

For this reason, experts suggest that companies test the idea carefully. A trial period allows managers to see what works and to listen to employee feedback. If the experiment is well planned, it may help organizations decide whether a four-day week is a realistic choice for their particular workplace.`,
  questions: [
    {
      q: "The fundamental premise of the modern four-day work framework involves:",
      options: [
        "Compressing operational days without reducing employee compensation.",
        "Proportionately reducing salary in exchange for fewer working hours.",
        "Mandating extended ten-hour daily shifts across all sectors.",
        "Restricting all professional duties exclusively to weekend shifts."
      ],
      correct: 0
    },
    {
      q: "Empirical trial results indicate that condensed work schedules led to:",
      options: [
        "Heightened job satisfaction combined with enhanced operational focus.",
        "A universal surge in employee turnover across participating firms.",
        "A preference among staff for longer daily workplace commutes.",
        "A decline in overall output due to widespread procrastination."
      ],
      correct: 0
    },
    {
      q: "Continuous-service industries struggle with four-day schedules primarily because:",
      options: [
        "Uninterrupted operational requirements complicate staffing coverage.",
        "Employees in service sectors express opposition to additional time off.",
        "Administrative regulations forbid flexible scheduling in healthcare.",
        "Customer traffic disappears during non-traditional business hours."
      ],
      correct: 0
    },
    {
      q: "In paragraph four, the phrase 'the benefits' refers to:",
      options: [
        "The positive health and productivity gains linked to reduced work days",
        "Overtime compensation earned by working extended hours",
        "Financial savings accrued from downsizing corporate staff",
        "Tax incentives granted to businesses adopting compressed schedules"
      ],
      correct: 0
    },
    {
      q: "Organizational consultants advise that firms considering compressed work schedules should:",
      options: [
        "Execute controlled pilot testing accompanied by structured feedback mechanisms.",
        "Implement immediate, permanent schedule shifts without preliminary trials.",
        "Restrict compressed scheduling options strictly to executive leadership.",
        "Reject compressed work models owing to potential implementation risks."
      ],
      correct: 0
    },
    {
      q: "What potential vulnerability of the four-day model is highlighted by critics?",
      options: [
        "The risk of work intensification leading to exhaustion on active workdays.",
        "The complete loss of client communication during off days.",
        "The inevitable drop in overall product manufacturing quality.",
        "The inability of management to track employee attendance."
      ],
      correct: 0
    }
  ]
},
{
  id: "t11",
  title: "Why Fewer People Carry Cash",
  body: `Not long ago, most people carried cash in their wallets. Today, many pay for everything with a card or a phone, from a cup of coffee to a monthly rent. Mobile payment systems allow customers to tap their device on a terminal, and the purchase is completed in seconds.

The main reason for this shift is convenience. Cards and phones are quick to use, and customers do not need to count coins or wait for change. Many apps also keep a record of each purchase, which helps users track their spending and prepare for tax season.

Businesses have found advantages as well. Handling cash takes time, and employees must count it at the end of each day. There is also a risk of theft or counting mistakes. Electronic payments reduce these problems, although merchants usually pay a small fee for each transaction.

However, not everyone benefits equally from the change. Some older customers feel uncomfortable with new technology, and some people do not have bank accounts at all. In addition, a power failure or a network problem can make it impossible to pay with a card. For these reasons, certain governments have required stores to continue accepting cash.

Financial experts suggest that carrying a small amount of money is still a sensible idea. Cash works without electricity, does not depend on a connection, and can be useful in emergencies. As payment methods continue to change, a balanced approach may be the most reliable choice.`,
  questions: [
    {
      q: "The societal transition away from physical currency toward digital transactions is propelled mainly by:",
      options: [
        "Enhanced transactional speed and operational convenience.",
        "Government mandates prohibiting paper currency circulation.",
        "Substantial price markdowns on digital purchases.",
        "The complete elimination of merchant transaction fees."
      ],
      correct: 0
    },
    {
      q: "In addition to settlement speed, mobile financial software assists users by:",
      options: [
        "Automating expenditure logging and fiscal documentation.",
        "Absorbing personal income tax obligations on behalf of users.",
        "Eliminating the necessity for institutional bank accounts.",
        "Preventing all forms of retail impulse buying."
      ],
      correct: 0
    },
    {
      q: "From a commercial perspective, adopting digital point-of-sale systems involves a trade-off between:",
      options: [
        "Reduced cash-handling risks and transaction processing costs.",
        "Higher employee wages and lower customer volume.",
        "Shorter store operating hours and higher inventory loss.",
        "Increased physical security needs and slower checkout lines."
      ],
      correct: 0
    },
    {
      q: "Legislative interventions mandating physical cash acceptance aim to protect:",
      options: [
        "Demographics vulnerable to technological exclusion or network outages.",
        "Banking institutions seeking to expand paper note production.",
        "Large retail conglomerates seeking to avoid card interchange fees.",
        "Technology firms marketing mobile payment infrastructure."
      ],
      correct: 0
    },
    {
      q: "Financial advisors advocate maintaining a modest physical cash reserve because:",
      options: [
        "It provides non-contingent utility during technological grid failures.",
        "It yields higher interest rates than digital accounts.",
        "It guarantees immunity from retail price inflation.",
        "It remains legally required for all minor transactions."
      ],
      correct: 0
    },
    {
      q: "What can be inferred about the author's ultimate stance on payment methods?",
      options: [
        "Prudence lies in maintaining a dual approach rather than relying exclusively on digital systems.",
        "Complete reliance on mobile applications represents the safest long-term strategy.",
        "Physical currency should be phased out entirely within urban centers.",
        "Digital payments pose unacceptable security risks for average consumers."
      ],
      correct: 0
    }
  ]
},
{
  id: "t12",
  title: "The Rising Cost of Youth Sports",
  body: `Playing sports has long been seen as a healthy and affordable activity for young people. Today, however, many parents say that the cost of children's sports has increased sharply. Registration fees, uniforms, equipment, and travel to tournaments can add up to thousands of dollars each year.

One reason for the increase is the growing number of competitive leagues. Some teams now hold practices several times a week and travel to other cities for games. Coaches with professional training are often hired, and these services are usually paid for by the families.

This trend can create problems. Children from families with lower incomes may be unable to join teams that require expensive equipment or long trips. As a result, talented players sometimes leave sports simply because their families cannot afford to continue.

Some communities are trying to address the issue. Local clubs have started equipment exchanges, where families can donate or borrow used skates, shoes, and helmets. Certain cities also provide grants that reduce fees for families who need help. In addition, some schools offer after-school programs where students can play for free.

Experts remind parents that the main goal of youth sports should be enjoyment and healthy habits, not constant competition. A child can gain confidence, teamwork skills, and friendships in a simple neighbourhood league just as easily as in an expensive travelling team. By focusing on participation rather than prestige, communities may keep sports accessible to more children.`,
  questions: [
    {
      q: "Financial inflation in youth athletics is primarily driven by:",
      options: [
        "The professionalization of coaching and elite travel league structures.",
        "Mandatory state taxation on amateur recreational activities.",
        "A decline in overall youth participation across regional leagues.",
        "The rising cost of basic public facility rentals."
      ],
      correct: 0
    },
    {
      q: "The escalation of participation costs poses an equity challenge because:",
      options: [
        "Socioeconomic barriers force underfunded youth out of athletic programs.",
        "Municipalities are legally forced to close recreational facilities.",
        "Professional coaches refuse to train non-elite athletes.",
        "School districts are eliminating physical education classes."
      ],
      correct: 0
    },
    {
      q: "Equipment recycled-gear drives function within communities to:",
      options: [
        "Alleviate financial burdens by providing shared athletic gear.",
        "Generate revenue for elite competitive travel teams.",
        "Standardize equipment models across all regional clubs.",
        "Replace municipal recreation subsidies entirely."
      ],
      correct: 0
    },
    {
      q: "In paragraph five, the word 'accessible' is closest in meaning to:",
      options: [
        "Attainable for participation regardless of socioeconomic background",
        "Exclusively reserved for high-performing athletic prospects",
        "Geographically restricted to central urban locations",
        "Technically simple for beginner athletes to comprehend"
      ],
      correct: 0
    },
    {
      q: "Pediatric and athletic experts advocate that community sports frameworks should prioritize:",
      options: [
        "Holistic development and active engagement over status-driven competition.",
        "Early athletic specialization to secure professional opportunities.",
        "Maximized travel schedules to foster resilience under pressure.",
        "Strict skill-based screening to eliminate non-elite players."
      ],
      correct: 0
    },
    {
      q: "What can be inferred about the comparative developmental value of local versus traveling leagues?",
      options: [
        "Community-based leagues foster social and health benefits comparable to elite teams at a fraction of the cost.",
        "Travel leagues offer vastly superior psychological benefits to developing youth.",
        "Local leagues fail to teach fundamental teamwork and discipline.",
        "Expensive travel programs are necessary for building true self-confidence."
      ],
      correct: 0
    }
  ]
},
{
  id: "t13",
  title: "Noise in the Modern City",
  body: `City life is rarely quiet. Traffic, construction work, sirens, and crowds create a constant background of sound. Many residents become so used to this noise that they hardly notice it, yet researchers say that it can affect health and daily life.

Studies have linked long-term exposure to loud sounds with sleep problems, stress, and difficulty concentrating. Children who attend schools near busy roads or airports may find it harder to focus on their lessons. Even when the noise does not seem very loud, it can interrupt rest and slowly reduce a person's well-being.

To reduce these effects, some cities have introduced new rules. Construction work may be limited to certain hours, and delivery trucks may be directed to quieter routes at night. Other cities plant trees and build barriers along highways, which can absorb some of the sound. Quieter pavement materials are also being tested on major roads.

Residents can take steps as well. Thick curtains, double-glazed windows, and rugs help block sound inside the home. Some people use white noise machines to cover sudden sounds that might wake them. Choosing a bedroom at the back of the building, away from the street, can also make a noticeable difference.

However, not all noise is considered negative. Music from street performers, children playing in parks, and the sound of a lively market can make a neighbourhood feel energetic. The challenge for planners is to reduce harmful noise while preserving the sounds that give a city its character.`,
  questions: [
    {
      q: "Chronic exposure to acoustic pollution in urban environments is associated with:",
      options: [
        "Cognitive fatigue, elevated stress, and disrupted sleep architecture.",
        "Immediate and irreversible physiological hearing loss in all citizens.",
        "Improved psychological resilience among long-term residents.",
        "Enhanced academic focus among students in high-traffic zones."
      ],
      correct: 0
    },
    {
      q: "Municipal strategies for noise abatement include:",
      options: [
        "Structural sound barriers, traffic rerouting, and acoustic paving.",
        "A total ban on private vehicular travel during daytime hours.",
        "Mandatory relocation of commercial airports away from provinces.",
        "The complete prohibition of outdoor public gatherings."
      ],
      correct: 0
    },
    {
      q: "Residential soundproofing can be achieved domestically through:",
      options: [
        "Deploying dense textiles, dual-pane glass, and masking acoustics.",
        "Keeping windows open to equalize interior and exterior pressure.",
        "Removing soft floor coverings to reflect ambient sound waves.",
        "Positioning sleeping quarters directly adjacent to main roadways."
      ],
      correct: 0
    },
    {
      q: "In paragraph three, the phrase 'these effects' pertains to:",
      options: [
        "The adverse physiological and cognitive impacts of chronic noise",
        "The economic costs of implementing citywide infrastructure projects",
        "The beneficial social energy produced by outdoor urban markets",
        "The architectural guidelines governing modern building design"
      ],
      correct: 0
    },
    {
      q: "The primary dilemma facing contemporary urban planners involves:",
      options: [
        "Mitigating hazardous noise while retaining vibrant cultural sounds.",
        "Eradicating all ambient sound sources to achieve total silence.",
        "Prioritizing industrial traffic movement over residential comfort.",
        "Relocating public parks outside municipal residential zones."
      ],
      correct: 0
    },
    {
      q: "What can be inferred about human habituation to urban noise?",
      options: [
        "Psychological adaptation to noise does not protect individuals from its physiological harms.",
        "Residents who claim to ignore city noise suffer no measurable health consequences.",
        "Subconscious awareness of noise completely vanishes after a few months.",
        "Acoustic habituation enhances a person's overall quality of sleep."
      ],
      correct: 0
    }
  ]
},
{
  id: "t14",
  title: "The Shift toward Electric Vehicles in Urban Transit",
  body: `Across major metropolitan areas, public transit authorities are accelerating the transition from diesel-powered buses to fully electric fleets. Proponents highlight that electric buses generate zero tailpipe emissions, significantly improving urban air quality and advancing municipal climate targets. Furthermore, despite higher initial purchase prices, electric transit vehicles offer substantially lower long-term maintenance and fuel expenditures over their operational lifespan.

However, the widespread deployment of electric transit networks presents complex infrastructure challenges. Transit agencies must construct high-capacity charging facilities at central depots and along route terminals to ensure uninterrupted scheduling. Additionally, grid capacity must be expanded to manage peak charging loads without overburdening municipal electricity networks. Cold winter climates also present operational hurdles, as subzero temperatures temporarily diminish battery storage capacity and increase energy consumption for cabin heating.

To mitigate these constraints, municipalities are adopting hybrid strategies. Transit planners are deploying high-output rapid chargers that recharge bus batteries during brief driver rest breaks at end-of-line stations. Agencies are also integrating smart grid management software to schedule fleet charging during off-peak night hours when electricity rates and power grid demands are lowest.

Urban transportation experts emphasize that electrification represents only one aspect of sustainable mobility. Achieving true environmental resilience requires expanding overall transit network capacity, improving service frequency, and encouraging public participation to reduce reliance on private automobiles.`,
  questions: [
    {
      q: "According to the passage, a primary financial advantage of electric buses over diesel vehicles is:",
      options: [
        "Reduced operational and maintenance costs over the vehicle's lifetime.",
        "Lower initial purchase prices from automotive manufacturers.",
        "Immediate federal subsidies that cover all infrastructure expenditures.",
        "The complete elimination of depot storage facility costs."
      ],
      correct: 0
    },
    {
      q: "What infrastructure demand is necessary to support city-wide electric bus fleets?",
      options: [
        "Upgrading power grid capacity and building specialized charging stations.",
        "Replacing all urban roads with high-friction pavement.",
        "Constructing underground subways to replace surface routes.",
        "Converting central depots into solar energy generating farms."
      ],
      correct: 0
    },
    {
      q: "Why do subzero temperatures pose an operational challenge for electric transit buses?",
      options: [
        "They reduce battery efficiency and increase energy draw for heating.",
        "They cause fast-charging terminal software to shut down completely.",
        "They prevent driver break schedules from being maintained.",
        "They permanently damage the structural chassis of the vehicles."
      ],
      correct: 0
    },
    {
      q: "In paragraph three, the word 'mitigate' is closest in meaning to:",
      options: [
        "Lessen the severity or impact of operational limitations",
        "Completely eliminate the need for electrical energy",
        "Ignore underlying problems until they resolve naturally",
        "Expand the scope of technical problems to new areas"
      ],
      correct: 0
    },
    {
      q: "How are transit agencies addressing the high power demand of fleet charging?",
      options: [
        "By using automated systems to schedule charging during off-peak hours.",
        "By operating buses exclusively during afternoon daylight hours.",
        "By relying entirely on onboard solar panel collection systems.",
        "By reducing the overall number of active transit routes."
      ],
      correct: 0
    },
    {
      q: "What is the author's main conclusion regarding urban environmental resilience?",
      options: [
        "Fleet electrification must be paired with service expansion to reduce reliance on private cars.",
        "Electric buses alone will solve all municipal traffic and climate issues.",
        "Private automobiles should be completely banned from city centers.",
        "Municipalities should delay transit electrification until grid technology improves."
      ],
      correct: 0
    }
  ]
},

// information


{
  id: "t15",
  title: "The Aurora Borealis Explained",
  body: `A. The Aurora Borealis, commonly known as the Northern Lights, is a breathtaking atmospheric phenomenon primarily visible in high-latitude regions surrounding the Arctic. For millennia, these luminous displays of green, purple, and red light captivated indigenous populations and early explorers, inspiring numerous cultural myths and folklore. Today, modern atmospheric science has demystified the phenomenon, revealing that these vibrant nocturnal light shows are the direct result of complex energetic interactions between solar radiation and Earth’s protective magnetic field.

B. The primary mechanism behind the aurora begins roughly 150 million kilometres away on the surface of the Sun. During periods of heightened solar activity, the Sun releases continuous streams of charged subatomic particles—mostly electrons and protons—known as the solar wind. As these high-speed particles stream toward Earth, the planet’s magnetosphere deflects the majority of them. However, near the magnetic poles, where the geomagnetic field lines funnel downward toward the atmosphere, some particles manage to penetrate the upper layers of Earth’s magnetosphere.

C. Once inside the upper atmosphere, these energetic solar particles collide directly with gas molecules, predominantly oxygen and nitrogen, located between 80 and 300 kilometres above the surface. These collisions transfer energy to the atmospheric gas molecules, exciting their electrons to higher energy levels. As the excited electrons naturally return to their baseline ground state, they release this excess energy in the form of photons. The specific color of the light emitted depends on both the altitude of the collision and the type of gas involved; for instance, collision with oxygen at lower altitudes produces the characteristic brilliant emerald green, whereas high-altitude oxygen generates rare deep red hues.

D. While auroras occur year-round, human visibility of the phenomenon varies significantly depending on several environmental factors. Geographic location within the "auroral oval"—a ring-shaped zone centered around Earth's magnetic poles—provides the highest probability of sightings, making regions in northern Canada, Alaska, and Scandinavia prime viewing locations. Additionally, optimal viewing requires clear, cloudless skies and extreme darkness, free from both artificial light pollution and bright moonlight. Solar cycles also play a crucial role, with auroral activity peaking every eleven years during periods known as the solar maximum.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Which paragraph explains how solar particles collide with atmospheric gases to produce different colors of light?",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Which paragraph details the conditions and geographic locations required for optimal human observation of the lights?",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Which paragraph introduces the phenomenon and its shift from historical mythology to modern scientific understanding?",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Which paragraph describes the origin of charged particles on the Sun and how they enter Earth's magnetic field?",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Which paragraph mentions the exact cost of commercial tours designed for viewing the Northern Lights?",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t16",
  title: "The Nassagaweya Canal",
  body: `A. Engineered during the expansion of southern Ontario’s industrial corridors, the Nassagaweya Canal was designed to overcome significant geographical barriers to freight transport. Before its construction, local manufacturers and agricultural producers relied heavily on slow, weather-dependent overland routes to move timber, crushed limestone, and grain. The proposal to carve a navigable waterway through the rugged terrain of the Niagara Escarpment was initially met with skepticism. However, visionary regional planners argued that a controlled inland passage would dramatically reduce transit times and lower shipping overhead for growing settlements.

B. The physical construction of the canal required exceptional manual labor and innovative engineering solutions for its time. Workers utilized heavy explosives, steam-powered shovels, and teams of draft horses to cut through dense rock formations and dense clay soil. A primary challenge involved managing the steep elevation drops along the route, which required the design of a series of stone-masonry locks. These lock systems allowed barges to be safely raised and lowered using controlled water displacement, ensuring smooth navigation even during dry summer months when river levels dropped.

C. Beyond its immediate commercial benefits, the canal served as a catalyst for socio-economic transformation across the surrounding municipality. Small trading posts along the waterway rapidly expanded into thriving mill towns equipped with sawmills, iron foundries, and warehouses. The reliable access to raw materials attracted skilled tradespeople and immigrant laborers, accelerating urbanization in the region. Furthermore, the canal’s construction fostered early investments in supporting infrastructure, including wooden toll bridges and connecting gravel roads.

D. By the early twentieth century, the strategic importance of the Nassagaweya Canal began to decline rapidly following the expansion of regional railway networks. Trains offered significantly faster year-round transport that was unaffected by winter ice freezes that regularly paralyzed canal traffic for months. As commercial barge traffic dwindled, maintenance of the locks was eventually abandoned. Today, while large sections of the original waterway have been reclaimed by local wetland vegetation, preserved masonry ruins along the historic route now form part of a protected heritage trail.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Which paragraph describes the engineering techniques and lock systems used to handle elevation changes?",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Which paragraph explains how the canal stimulated urban growth and economic development in local communities?",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Which paragraph outlines the initial purpose of the canal and the transport difficulties that existed prior to its construction?",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Which paragraph details why the canal lost its commercial importance and what remains of it today?",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Which paragraph states the exact amount of toll fees charged to barges passing through the canal locks?",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t17",
  title: "Wild Rice in Canada",
  body: `A. Despite its common name, wild rice (known as manoomin in Indigenous languages) is not a true rice species, but rather an aquatic grain-producing grass native to the shallow lakes and slow-moving rivers of North America. For centuries, this nutrient-dense cereal was a crucial staple food for Indigenous nations across the Canadian Shield and Great Lakes regions, including the Ojibwe and Cree. Beyond its dietary importance as a rich source of protein and complex carbohydrates, wild rice holds deep cultural and spiritual significance, often tied to traditional creation stories, community gatherings, and seasonal food sovereignty.

B. The traditional harvesting of wild rice is a labor-intensive process that demands precise timing, environmental awareness, and specialized techniques. Harvesting typically takes place in late summer using canoes to navigate the dense aquatic beds without damaging the fragile plants. One person gently bends the mature stalks over the edge of the canoe with a smooth wooden stick, while using a second stick to lightly strike the seed heads, causing the ripe grains to fall into the boat. This selective hand-harvesting method ensures that unripened seeds remain intact on the stalk to mature, while a portion drops into the water bed to naturally seed the following year’s crop.

C. Once gathered from the water, the raw grain must undergo several meticulous processing steps before it becomes edible and shelf-stable. First, the harvested grains are spread out in thin layers to air-dry and cure, preventing spoilage. Next, the rice is parched over a controlled fire, a crucial step that loosens the tough outer hull while imparting a distinct smoky flavor. The husks are then separated through a process known as dancing or treading, followed by winnowing, where the grains are tossed into the air so the light wind blows away the chaff, leaving behind the dark, glossy kernels.

D. In modern Canada, wild rice faces growing ecological pressures from industrial development and environmental change. Fluctuating water levels caused by hydroelectric dams, shoreline development, and agricultural runoff have severely disrupted traditional growing habitats. Furthermore, commercial farming operations that utilize mechanical harvesters have altered the market dynamics of this ancestral grain. In response, Indigenous communities and conservation groups are actively working to protect natural waterways, restore historic rice beds, and secure legal recognition for traditional harvesting rights to preserve this vital ecological and cultural resource.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Navigational practices, physical tools, and non-destructive gathering routines designed to sustain future aquatic crop cycles.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Multi-stage post-harvest preparation techniques involving thermal treatment, hull separation, and airflow residue removal.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "The biological classification of the native plant alongside its nutritional and ceremonial roles among First Nations populations.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Modern industrial disruptions to freshwater ecosystems, commercial market shifts, and community-led preservation movements.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Specific per-kilogram retail markups and grocery distribution costs for wild rice across Canadian provinces.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t18",
  title: "Monarch Butterfly Migration",
  body: `A. The annual migration of the monarch butterfly is widely regarded as one of the most extraordinary natural phenomena in the animal kingdom. Every autumn, millions of these delicate insects undertake a multi-thousand-kilometer journey from their breeding grounds in southern Canada and the northern United States toward the high-altitude oyamel fir forests of central Mexico. Unlike birds or whales that make repetitive seasonal round trips as individuals, no single butterfly completes the entire round trip. Instead, the migration is a multi-generational voyage, requiring up to four successive generations to complete the full journey back north each spring.

B. The specific generation that performs the arduous southward trek in the fall is biologically distinct from its predecessors. Known as the "super-generation," these monarchs enter a state of reproductive diapause, postponing sexual maturity to conserve energy. Powered by a combination of internal magnetic cues and a solar compass, they navigate vast distances while feeding on flower nectar to store lipids. Upon reaching their overwintering sanctuaries, they cluster closely together on tree branches by the millions, creating a dense thermal microclimate that protects them from freezing alpine temperatures until spring arrives.

C. In spring, the overwintered monarchs awaken, mate, and begin the first leg of the northern return journey, laying eggs on milkweed plants in the southern regions of North America before dying. Milkweed is essential to the monarch’s lifecycle, as it serves as the sole food source for emerging caterpillars. The toxins contained within the plant are absorbed by the larvae, making both the caterpillars and adult butterflies unpalatable to predators. As subsequent generations hatch, mature, and continue migrating further north, they progressively recolonize the Canadian landscape, filling meadows and gardens by mid-summer.

D. Despite their evolutionary resilience, monarch populations have experienced a dramatic decline over recent decades due to human activities. Industrial agriculture has severely depleted native milkweed supplies through widespread herbicide use, while deforestation and illegal logging in Mexico have threatened their delicate wintering habitats. Additionally, climate change presents new hazards, as erratic weather patterns and extreme temperature shifts disrupt migratory timing and nectar availability. In response, international conservation initiatives and community-driven projects are focused on planting milkweed corridors and restoring natural habitats across North America.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Physiological dormancy mechanisms, internal navigation tools, and defensive clustering strategies used to withstand extreme cold.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "The necessity of a host plant for larval nourishment and defense, followed by the sequential push toward northern territories.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "The vast spatial scale of the autumnal passage and its reliance on sequential successional lifespans rather than individual return trips.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Anthropogenic degradation of essential habitats and multi-national ecological restoration projects.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Government monetary subsidies provided to agricultural landowners who construct protected floral reserves.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t19",
  title: "The Klondike Gold Rush",
  body: `A. In August 1896, local prospectors discovered rich gold deposits in Rabbit Creek, a tributary of the Klondike River near Dawson City, Yukon. When news of the strike reached major North American cities the following year, it triggered an unprecedented influx of hopeful stampeders. Driven by the promise of sudden wealth during a period of widespread economic depression, an estimated 100,000 individuals set out for the remote northern territory. However, due to the extreme hazards of arctic travel and rigorous physical demands, only about a third of those who embarked on the journey successfully reached the goldfields.

B. Reaching the Klondike required navigating brutal geographic terrain and harsh subarctic conditions. Most stampeders traveled by sea to coastal Alaska before attempting steep mountain passes, such as the infamous Chilkoot Trail. To prevent mass starvation in the wilderness, Canadian authorities enforced a strict policy requiring each prospector to carry a year’s supply of food and equipment—roughly one ton of goods—over the mountains. This mandated haul forced stampeders to climb the ice-carved trails dozens of times, carrying heavy loads on their backs before constructing wooden boats to navigate the treacherous Yukon River system toward Dawson City.

C. The sudden arrival of tens of thousands of prospectors permanently transformed both the local landscape and the social structure of the region. Dawson City, once a quiet Indigenous fishing site, exploded almost overnight into the largest urban center northwest of Winnipeg, complete with supply stores, hotels, and newspapers. However, the economic prosperity was unevenly distributed; the vast majority of latecomers found that all lucrative creek claims had already been staked. Furthermore, the rapid industrialization severely disrupted the traditional hunting and fishing grounds of the local Tr’ondëk Hwëch’in First Nation, forcing them to adapt to severe environmental degradation and cultural displacement.

D. The Klondike Gold Rush was historically brief, reaching its peak between 1897 and 1899. By the summer of 1899, news of fresh gold discoveries in Nome, Alaska, prompted thousands of disillusioned prospectors to abandon Dawson City as quickly as they had arrived. While individual panning was rapidly replaced by large-scale corporate mining machinery, the legacy of the event endured. The gold rush accelerated the administrative development of the Canadian Northwest, directly leading to the establishment of the Yukon as an independent territory and embedding the region’s dramatic history into national folklore.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Government-enforced provisions for travelers and the grueling physical effort needed to transport cargo across alpine passes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "The swift growth of a settlement into a commercial hub and the subsequent upheaval experienced by Indigenous communities.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "The initial mineral finding in the northern wilderness and the low completion rate among traveling fortune seekers.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "The sudden decline of the migration, the shift toward industrial extraction, and the resulting administrative boundary changes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "The precise metric tonnage of refined precious metal harvested from Yukon deposits throughout the decade.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t20",
  title: "Canadian Peatlands: Formation and Ecological Role",
  body: `A. Covering vast stretches of the Canadian boreal and subarctic landscapes, peatlands—comprising bogs and fens—represent one of the country's most significant wetland ecosystems. These unique environments began forming thousands of years ago following the retreat of glacial ice sheets. In poorly drained depressions characterized by waterlogged conditions and low oxygen levels, dead plant matter, primarily sphagnum mosses, decomposes at an exceptionally slow rate. Over millennia, layers of partially decayed organic material accumulate into dense deposits known as peat, establishing vast freshwater reservoirs and shaping regional hydrology.

B. The ecological importance of Canadian peatlands extends far beyond their immediate geographic boundaries, particularly regarding global climate regulation. Although covering only a fraction of the Earth's surface, these wetlands function as immense terrestrial carbon sinks, storing substantially more carbon per hectare than tropical rainforests. By trapping atmospheric carbon dioxide within dense organic layers, peatlands prevent greenhouse gases from contributing to atmospheric warming. However, when these delicate ecosystems are drained or disturbed, the stored carbon reacts with oxygen and releases vast quantities of carbon dioxide and methane back into the atmosphere.

C. In addition to carbon sequestration, peatlands provide specialized habitats for a diverse array of plant and animal species adapted to acidic and nutrient-poor conditions. Iconic wildlife, such as the woodland caribou, relies on extensive, undisturbed peatland networks for foraging and protection from predators during calving seasons. Rare flora, including carnivorous pitcher plants and specialized orchids, thrive in these nutrient-scarce aquatic soils. Furthermore, the thick moss layers act as natural water filtration systems, absorbing pollutants and regulating the downstream flow of clean freshwater into surrounding river basins.

D. Despite their critical environmental functions, Canadian peatlands face increasing pressure from human activities and changing climate patterns. Commercial peat moss harvesting for horticulture, along with infrastructure development for mining, oil extraction, and forestry, has fragmented and degraded significant wetland areas. Additionally, rising global temperatures and prolonged summer droughts increase the risk of severe peat fires, which burn deep underground and are notoriously difficult to extinguish. In response, environmental organizations and governments are implementing conservation policies focused on peatland restoration and sustainable land-use management.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "The capacity of wetlands to capture greenhouse emissions worldwide and the atmospheric risks associated with habitat disruption.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "The unique flora and fauna that thrive in low-nutrient environments, as well as the natural purification services these ecosystems provide.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "The ancient geological origins of wetlands and the gradual, low-oxygen process of organic mass buildup.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Industrial hazards, subterranean fire dangers, and regulatory steps taken to protect vulnerable wetland terrains.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "The exact financial profits earned by Canadian horticultural companies exporting peat products overseas.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t21",
  title: "Honey Bees in Canada: Behaviour and Ecological Role",
  body: `A. Introduced to North America by European settlers in the seventeenth century, honey bees (Apis mellifera) have become an integral component of Canada’s agricultural infrastructure. Though not native to the continent, these highly social insects play a crucial role in supporting food security across the provinces. Commercial apiculture contributes hundreds of millions of dollars annually to the Canadian economy, both through direct honey production and, more importantly, by providing paid pollination services for major cash crops, including canola, apples, blueberries, and hybrid seed crops.

B. The complex social organization of a honey bee colony enables it to survive Canada’s drastic seasonal climate shifts. A single hive operates as a superorganism comprising a single reproductive queen, thousands of female worker bees, and seasonal male drones. During the short summer months, worker bees demonstrate remarkable foraging behavior, traveling several kilometers from the hive to collect nectar and pollen. Through a series of intricate movements known as the "waggle dance," returning foragers communicate precise directions, distance, and resource quality to other colony members, ensuring efficient division of labor.

C. Surviving the subzero temperatures of Canadian winters requires unique physiological and behavioral adaptations. Unlike native solitary bees that hibernate individually, honey bees remain active inside the hive throughout the winter. As outdoor temperatures drop, the colony forms a tight cluster around the queen, continuously vibrating their flight muscles to generate thermal energy. By consuming stored honey reserves accumulated during the warmer months, the bees keep the interior core of the cluster at a stable temperature of roughly 35°C, even when exterior conditions fall well below freezing.

D. Despite their importance, honey bee populations in Canada face ongoing threats from complex environmental stressors. Beekeepers regularly report elevated winter colony losses caused by parasitic mites, particularly Varroa destructor, which weaken bees and transmit devastating viral infections. Furthermore, exposure to agricultural pesticides, loss of diverse floral habitats due to monoculture farming, and unpredictable weather patterns driven by climate change further compromise hive immune systems. In response, Canadian researchers and apiculturists are actively breeding cold-hardy, disease-resistant bee lineages and implementing sustainable management protocols.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "How the internal organization of a hive functions alongside physical signaling to optimize gatherer efficiency during warmer months.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "The physical strategies and energy-generating behaviors utilized by colonies to maintain a constant internal climate during severe freezing conditions.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "The non-indigenous origins of the species and its significant financial impact on agricultural yields across the nation.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Biological hazards and modern agricultural practices that harm hives, as well as ongoing efforts to cultivate stronger stocks.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "The specific commercial valuation and consumer pricing structure of organic honey sold across Canadian grocery chains.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t22",
  title: "Churchill, Manitoba: Polar Bear Capital of the World",
  body: `A. Situated on the rugged western shore of Hudson Bay, the small northern town of Churchill, Manitoba, is globally recognized as the "Polar Bear Capital of the World." Every autumn, hundreds of polar bears (Ursus maritimus) migrate toward the coast, congregating near the town while awaiting the annual freezing of the bay. For centuries, this area served as a crucial hunting ground for Indigenous peoples and later as a remote fur-trading post. Today, however, Churchill’s international reputation stems primarily from its unique position as one of the few human settlements where people can safely observe these massive Arctic predators in their natural habitat.

B. The seasonal concentration of polar bears around Churchill is directly tied to the unique oceanographic conditions of Hudson Bay. As autumn temperatures drop, freshwater rivers emptying into the bay lower the salinity of the coastal water, causing sea ice to form earlier here than in surrounding regions. This early ice formation provides the bears with an essential platform to begin their winter hunting season, where they rely heavily on preying upon ringed seals to rebuild vital fat reserves. Before the ice solidifies completely, the bears wait along the coastline in a state of walking hibernation, conserving energy after months of summer fasting.

C. Living in such close proximity to apex predators presents significant safety challenges for local residents, prompting the community to develop specialized wildlife management strategies. The local government operates a comprehensive "Polar Bear Alert Program," which includes a 24-hour hotline, town patrols, and designated holding facilities—often referred to as the polar bear jail. Bears that wander too close to residential areas are safely captured using non-lethal deterrents or live traps, held temporarily until ice forms on the bay, and then transported via helicopter deep into the wilderness to prevent dangerous human-bear conflicts.

D. In recent decades, Churchill’s seasonal bear population has faced growing threats from environmental changes. Climate change has caused Hudson Bay’s sea ice to freeze significantly later in the autumn and melt earlier in the spring, shortening the crucial hunting season for the bears by several weeks. This reduced ice coverage forces bears to spend longer periods on land, leading to declining body mass and lower reproductive rates. Consequently, local conservation organizations and scientists use Churchill as a vital research hub to monitor populations and study the long-term impacts of Arctic warming on marine ecosystems.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Specific oceanographic factors causing early ice formation and seal hunting habits.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Local safety protocols, patrol systems, and relocation procedures for wandering predators.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Geographic setting, historical context, and modern status as a polar bear viewing destination.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Warming trends shortening hunting seasons and scientific research monitoring health decline.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Annual revenue figures generated by local hotel operators during the peak tourist season.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t23",
  title: "Permafrost in Canada: Thawing Impacts",
  body: `A. Permafrost—ground that remains continuously frozen for two or more consecutive years—underlies nearly half of Canada’s landmass, primarily across the northern territories and subarctic regions. Consisting of a mixture of soil, gravel, and organic matter bound together by ice, this frozen foundation has maintained structural stability across the Arctic landscape for thousands of years. However, rapidly rising global temperatures are causing permafrost to thaw at an unprecedented rate, transforming what was once considered permanently solid ground into an unstable and shifting environment.

B. The degradation of permafrost poses an immediate and severe threat to Northern infrastructure and human settlements. Buildings, roads, airport runways, and industrial pipelines constructed on top of frozen soil rely on its load-bearing capacity. As the underground ice melts, the supporting earth slumps and collapses—a process known as thermokarst subsidence. This shift causes building foundations to crack, highway surfaces to buckle, and critical transport routes to become impassable, resulting in astronomical maintenance costs for northern municipalities and remote Indigenous communities.

C. Beyond local structural damage, the thawing of Canadian permafrost carries profound global climate implications. Deep within the frozen soil lie vast quantities of ancient, un-decayed organic material from dead plants and animals. When the ground warms, soil microbes awaken and decompose this organic matter, releasing massive volumes of greenhouse gases—specifically carbon dioxide and methane—into the atmosphere. This release creates a dangerous positive feedback loop: emitted gases accelerate atmospheric warming, which in turn speeds up further permafrost thaw.

D. Adapting to these environmental transformations requires innovative engineering solutions and proactive policy changes. Researchers and civil engineers across Canada are developing specialized techniques, such as installing thermosyphon tubes that extract heat from the ground to keep underlying soils frozen beneath critical structures. Concurrently, environmental scientists are using satellite monitoring and remote sensing technology to map vulnerable zones. These efforts aim to help planners mitigate infrastructure damage and prepare for long-term ecological shifts in Canada’s North.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Structural hazards, ground slumping, and financial burdens on northern communities.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Decomposition of ancient organic matter releasing gases into a feedback loop.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Geographic extent, composition of frozen soil, and recent climate-driven instability.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Technical cooling adaptations, satellite mapping, and planning strategies.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Exact monetary compensation packages provided to residents relocated due to ground collapse.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t24",
  title: "Tidal Energy in the Bay of Fundy",
  body: `A. Located between the provinces of Nova Scotia and New Brunswick, the Bay of Fundy is globally renowned for experiencing the highest tidal range on Earth. Driven by gravitational forces from the moon and sun combined with the bay’s unique funnel-like shape, more than 160 billion tonnes of seawater flow in and out of the basin twice daily. This colossal movement of water creates powerful currents that hold immense potential for clean, renewable power generation. For decades, green energy advocates and engineers have viewed the region as an extraordinary natural laboratory for harnessing marine hydrokinetic energy.

B. Extracting electricity from such aggressive aquatic movements requires specialized turbine technology capable of withstanding extreme environmental forces. Unlike conventional hydroelectric dams that block river flows, modern in-stream tidal turbines are installed directly on the seabed. As the tide shifts, the rushing currents spin massive submerged rotor blades, turning generators that transmit electricity to the mainland grid via underwater cables. Because tides are governed by celestial mechanics, tidal energy offers an unprecedented advantage over solar and wind power: complete, long-term predictability in power output.

C. Despite its tremendous promises, deploying heavy technology in the Bay of Fundy presents unprecedented engineering and maintenance obstacles. The dynamic marine environment features crushing water pressures, heavy silt sediment, and severe winter ice floes that can damage delicate rotor mechanisms. Early prototype turbines deployed in the passage suffered severe structural degradation, with multi-tonne blades snapping under the force of the surging current. These failures underscored the necessity for ultra-durable materials, advanced biofouling coatings, and modular designs that allow for easier submerged servicing.

D. Beyond technical viability, environmental researchers are carefully evaluating the potential impact of underwater turbines on local marine ecosystems. The Bay of Fundy serves as a critical habitat for migrating fish populations, marine mammals, and endangered North Atlantic right whales. Concerns focus on acoustic disturbance from turbine rotation and the risk of marine life colliding with moving blades. In response, acoustic monitoring arrays and environmental tracking sensors are continuously deployed alongside test turbines to ensure that commercial-scale energy production does not compromise regional biodiversity.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Seabed turbine mechanics, underwater electricity transmission, and predictable power output advantages.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Extreme marine hazards, prototype structural failures, and required material durability improvements.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Geographic setting, extreme tidal volume, and potential for marine hydrokinetic power generation.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Ecological impacts on marine species and continuous monitoring sensors deployed alongside test turbines.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Exact wholesale price per kilowatt-hour of tidal electricity sold to provincial utility companies.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t25",
  title: "The Discovery of Insulin in Canada",
  body: `A. Before the early 1920s, a diagnosis of Type 1 diabetes was effectively a terminal sentence. Patients suffering from the metabolic disorder were unable to process blood glucose, leading to rapid physical wasting, severe diabetic ketoacidosis, and inevitable early death. The only existing treatment was a strict starvation diet, which merely prolonged life by a few grueling months. Scientists worldwide had long suspected that a hormone produced by the pancreas regulated sugar metabolism, but isolating this delicate substance without it being destroyed by the digestive enzymes of the organ remained an elusive medical challenge.

B. In 1921, Dr. Frederick Banting, a young Canadian physician, formulated a novel surgical method to isolate the internal pancreatic secretions. He presented his theory to Professor John Macleod at the University of Toronto, who provided laboratory space, equipment, and a skilled assistant, graduate student Charles Best. Working through the hot summer months, Banting and Best successfully tied off the pancreatic ducts of experimental canines, causing the digestive tissues to atrophy while keeping the hormone-producing Islets of Langerhans intact. They then extracted a crude fluid, initially named "isletin," which dramatically lowered blood sugar levels in diabetic dogs.

C. Recognizing the profound potential of the discovery, Macleod expanded the research team by recruiting biochemist James Collip to refine and purify the extract for safe human administration. In January 1922, fourteen-year-old Leonard Thompson, who lay dying of severe diabetes in a Toronto hospital, became the first human patient to receive an injection of purified bovine insulin. The results were miraculous: the boy’s critical blood glucose levels dropped rapidly, his symptoms stabilized, and his strength returned. News of the successful clinical trial spread globally, transforming diabetes overnight from a fatal disease into a manageable chronic condition.

D. In recognition of their historic breakthrough, Banting and Macleod were awarded the Nobel Prize in Physiology or Medicine in 1923. Demonstrating remarkable scientific altruism, Banting immediately shared his prize money with Best, while Macleod shared his with Collip. Furthermore, the discovery team made the conscious decision to sell the original patent for insulin to the University of Toronto for just one dollar, believing that a life-saving medication should belong to the world rather than be exploited for commercial profit. This monumental Canadian achievement remains one of the most significant triumphs in the history of modern medicine.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Early isolation experiments, surgical techniques on pancreatic duct tissues, and initial canine trials.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Purification of the extract, successful human trials on a pediatric patient, and global medical impact.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "The fatal nature of diabetes prior to 1920, early treatment limits, and pancreatic enzyme difficulties.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Nobel Prize recognition, sharing of award funds, and selling the patent for symbolic value.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Specific manufacturing protocols and modern synthetic production costs for synthetic insulin variants.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t26",
  title: "Niagara Escarpment: Formation and Ecosystem",
  body: `A. Extending over 1,000 kilometers from New York State through southern Ontario to the Upper Peninsula of Michigan, the Niagara Escarpment is one of Eastern North America’s most prominent geological landforms. This continuous, cliff-like ridge is best known for creating the precipitous ledge over which Niagara Falls plunges. Beyond its famous waterfalls, the escarpment forms a massive natural wall that dictates local topography, hydrological flow patterns, and regional biodiversity. In recognition of its unique environmental importance, UNESCO designated the Canadian portion of the Niagara Escarpment as a Biosphere Reserve in 1990.

B. The origin of the escarpment dates back over 400 million years to the Silurian Period, when a vast, shallow inland sea covered the region. Over millions of years, layers of marine sediments—including mud, sand, and calcium-rich shell deposits—accumulated and compacted into distinct strata of sedimentary rock. The defining structural feature of the escarpment is its hard upper caprock of durable dolostone (dolomitic limestone), which rests atop softer underlying layers of shale and sandstone. Differential erosion caused by ancient glaciers, water currents, and weathering gradually wore away the softer bottom rocks, causing the hard caprock to periodically break off in vertical cliffs.

C. The steep, varied topography of the escarpment creates a wide diversity of microclimates and habitats within a highly urbanized and agricultural region. The cliff faces, ancient talus slopes, and deciduous forests provide critical refuge for hundreds of native species, including rare ferns, orchids, and wildlife such as the Jefferson salamander. Notably, the cliff edges support some of the oldest living trees in eastern North America, with gnarled eastern white cedars clinging to the bare rock faces, some exceeding 1,000 years in age. These ancient, slow-growing trees provide invaluable paleoclimate data for scientists studying historic weather patterns.

D. Modern preservation of the Niagara Escarpment requires a delicate balance between environmental conservation and economic activity. The landform’s rich limestone deposits make it a primary target for commercial aggregate quarrying, while rapid urban expansion in southern Ontario threatens to fragment its ecological corridors. To safeguard the corridor, the Ontario government established the Niagara Escarpment Plan, a land-use policy designed to control development while promoting public access. Today, the Bruce Trail—Canada’s oldest and longest marked footpath—runs along the entire length of the escarpment, allowing millions of hikers to experience its natural beauty annually.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Sedimentary rock layering, hard caprock composition, and differential erosion mechanisms.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Microclimates, refuge habitats for rare species, and thousand-year-old cedar trees on cliff edges.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Geographic span, relation to Niagara Falls, and international UNESCO designation.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Commercial quarrying threats, regional land-use planning, and the Bruce Trail footpath.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Annual maintenance costs and permit fees for operating commercial quarries along the ridge.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t27",
  title: "Prairie Wheat: Canada's Grain Empire",
  body: `A. The vast expanses of the Canadian Prairies—comprising Manitoba, Saskatchewan, and Alberta—form one of the world’s most productive agricultural regions. In the late nineteenth and early twentieth centuries, the settlement of western Canada was largely driven by the promise of fertile topsoil and agricultural expansion. Transforming millions of hectares of native grassland into cultivated farmland, early homesteaders established wheat as the dominant staple crop. Today, Canada ranks among the top global exporters of high-quality wheat, supplying international markets with essential grain products and maintaining a reputation for exceptional milling quality.

B. The successful cultivation of wheat in western Canada was made possible through groundbreaking agricultural innovation and crop breeding. The region’s harsh subarctic climate, characterized by short growing seasons and cold, dry conditions, initially posed a major threat to traditional European grain varieties. In the early 1900s, Canadian scientists developed "Marquis" wheat, an early-maturing, rust-resistant strain that could consistently ripen before the onset of early autumn frosts. This scientific breakthrough revolutionized prairie agriculture, allowing farmers to push the northern boundaries of crop production and dramatically increasing annual yields.

C. Beyond its agricultural importance, the wheat industry served as the primary engine for western Canada’s infrastructural and economic development. The necessity of moving millions of tonnes of harvested grain from landlocked prairie farms to ocean ports spurred the rapid construction of transcontinental railway lines and extensive networks of grain elevators. These iconic wooden structures, often called "prairie skyscrapers," lined railway tracks every few kilometers, functioning as local commercial hubs. The grain trade supported entire rural economies, giving rise to equipment manufacturers, financial institutions, and bustling transportation corridors.

D. In the modern era, Canadian prairie grain farming continues to evolve in response to shifting global demands and climate pressures. Farmers increasingly adopt precision agriculture technologies, such as GPS-guided machinery, soil moisture sensors, and direct-seeding methods to conserve topsoil and reduce fuel consumption. Modern wheat varieties are continuously bred to resist emerging plant diseases and endure extreme climate conditions, such as prolonged droughts. As a core component of Canada’s national GDP, the prairie wheat sector remains vital for both domestic food security and global agricultural trade.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Breeding early-maturing crop strains to overcome harsh subarctic weather and short growing seasons.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Transport networks, railway construction, and grain elevators fueling regional economic growth.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Historical transformation of prairie grassland into farmland and Canada's role as a major global grain exporter.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Adoption of precision farming tools, GPS technology, and drought-resistant crop breeding for future resilience.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Government-subsidized freight shipping tariffs per metric tonne for wheat transport along major rail routes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t28",
  title: "Lacrosse: Canada's Ancient Sport",
  body: `A. Long before European settlers arrived in North America, the game of lacrosse was played by Indigenous nations across the continent, particularly among the First Nations of the eastern woodlands and Great Lakes regions. Known by various traditional names, such as Tewaaraton in the Mohawk language, the sport held deep spiritual, social, and cultural significance. It was far more than a simple athletic competition; games were played to give thanks to the Creator, settle diplomatic disputes between nations, heal the sick, and prepare young warriors for the physical demands of hunting and combat.

B. Traditional Indigenous lacrosse was vast in scale and dramatically different from the modern structured sport. Contests could involve hundreds or even thousands of players on a single field that stretched for several kilometers without formal boundaries. Matches often lasted from sunrise to sunset over multiple days. Players utilized wooden sticks crafted from hickory with raw-hide netting to cradle and pass a small ball made of wood, deerskin, or solid rock. The game demanded extraordinary endurance, physical toughness, and strategic teamwork under highly intense conditions.

C. In the mid-nineteenth century, European Canadians in Montreal adopted the game and began formalizing its rules for urban competition. Dr. George Beers, a Montreal dentist, standardized the regulations in the 1860s by establishing set team sizes, defining field dimensions, and introducing a rubber ball. This modernization rapidly transformed lacrosse into a structured commercial sport across the country. In 1994, the Parliament of Canada officially recognized lacrosse's profound cultural heritage by declaring it Canada’s official national summer sport, alongside ice hockey as the national winter sport.

D. Today, lacrosse continues to thrive in both indoor arenas ("box lacrosse") and open fields ("field lacrosse") across Canada and internationally. While modern equipment features synthetic materials, titanium shafts, and protective padding, the core athleticism and strategic spirit of the game remain unchanged. Crucially, Indigenous teams, such as the Haudenosaunee Nationals, compete as independent sovereign nations in international world championships. This unique representation honors the ancestral roots of lacrosse, bridging ancient traditions with contemporary global sports culture.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Traditional equipment crafting, multi-day game durations, and vast field sizes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Standardization of rules in the 1860s and official federal recognition as a national sport.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Spiritual ceremonial origins, diplomatic dispute resolution, and traditional names among First Nations.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Contemporary variations, modern gear, and sovereign Indigenous team participation in global tournaments.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Specific manufacturing costs and sales revenues for professional titanium lacrosse sticks.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t29",
  title: "Sourdough Bread: History, Science, and Craft",
  body: `A. Sourdough is one of the oldest forms of grain leavening in human history, dating back thousands of years to ancient Egypt and the Fertile Crescent. Long before the isolation of commercial baker's yeast in the nineteenth century, traditional breadmaking relied entirely on wild fermentation. As European settlers, fur traders, and prospectors traveled across North America, wild yeast starters became a vital staple for survival. During the Klondike Gold Rush in northern Canada, miners famously carried sourdough starters close to their bodies to prevent the delicate microbial cultures from freezing in subzero Arctic temperatures.

B. The fundamental engine of sourdough bread is the starter culture, a symbiotic community of wild yeasts and lactic acid bacteria (LAB) living in a fermented flour and water mixture. Unlike commercial baker's yeast, which consists of a single isolated strain (Saccharomyces cerevisiae), a wild sourdough culture hosts complex ecosystems dominated by species like Lactobacillus sanfranciscensis. The wild yeasts metabolize starches to produce carbon dioxide gas and ethanol, creating the atmospheric bubbles that expand the dough structure, while the bacteria ferment simple sugars into lactic and acetic acids, giving the bread its signature tangy flavor profile.

C. Beyond flavor, the biological process of sourdough fermentation alters the physical and chemical properties of the dough in profound ways. The organic acids generated by lactic acid bacteria lower the pH of the mixture, creating an acidic environment that activates internal enzymes within the flour. This process breaks down complex proteins and partially degrades phytic acid, a compound found in whole grains that typically hinders nutrient absorption in human digestion. Consequently, long-fermented sourdough bread enhances the bioavailability of essential minerals like iron, zinc, and magnesium, while simultaneously softening the gluten structure.

D. In contemporary baking, sourdough has experienced a major resurgence as consumers seek natural, minimally processed alternatives to industrial factory loaves. Modern artisan bakers blend ancient fermentation traditions with precise temperature control, hydration ratios, and flour selection to tailor crumb structure and crust blister. The natural acidity of sourdough also acts as a natural preservative, inhibiting mold growth and extending shelf life without synthetic additives. Today, sourdough bread stands at the intersection of culinary heritage, biochemical complexity, and functional nutrition.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "Microbial interactions between wild yeast strains and acid-producing bacteria during fermentation.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "Enzymatic protein breakdown, phytic acid reduction, and enhanced mineral absorption benefits.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "Ancient origin of wild leavening and historical reliance on starter cultures during Arctic gold exploration.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Modern artisanal breadmaking trends, natural acidity preservation, and consumer preference shifts.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "Specific retail price comparisons between industrial factory loaves and sourdough breads in grocery stores.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    }
  ]
},
{
  id: "t30",
  title: "Birchbark Canoe: Craft and Heritage",
  body: `A. For thousands of years, the birchbark canoe served as the principal mode of transportation for Indigenous peoples across the vast boreal forests and waterways of North America. Perfectly adapted to the Canadian landscape, these lightweight, resilient watercraft enabled First Nations—including the Algonquin, Ojibwe, and Haudenosaunee—to navigate interconnected river networks, lakes, and coastal areas. The design was so exceptionally practical that early European fur traders and explorers quickly adopted it as the primary vehicle for expanding trade routes across the continent.

B. The construction of a traditional birchbark canoe is a masterpiece of indigenous engineering, relying entirely on natural materials harvested sustainably from the surrounding forest. The outer hull is constructed from the flexible bark of the paper birch (Betula papyrifera), harvested in large sheets during early summer when sap flow allows easy peeling without killing the tree. The structural framework—comprising ribs, gunwales, and thwarts—is crafted from split white cedar, chosen for its lightweight durability and bending flexibility. Rather than using metal fasteners, artisans stitch the bark panels together using pliable roots of the white spruce tree.

C. Waterproofing and sealing the vessel requires sophisticated natural chemistry. Craftsmen melt and combine pine or spruce resin with animal fat and finely powdered charcoal. The resin acts as a durable adhesive, the fat provides flexibility to prevent cracking in cold waters, and the charcoal hardens the compound while offering protection against degradation from solar radiation. This sealant is carefully applied over all stitched seams and root lashings. The resulting craft possesses a remarkably high weight-to-payload ratio, capable of carrying hundreds of kilograms of cargo while remaining light enough to be carried by a single person across overland portages.

D. Beyond its historical utility, the craft of building birchbark canoes represents a profound living cultural heritage. The intricate knowledge of timber selection, seasonal harvesting, and hand-shaping techniques was traditionally passed down orally through generations of master builders. Although modern synthetic materials like aluminum and fiberglass replaced birchbark canoes in commercial transport during the twentieth century, Indigenous artisans and cultural historians actively preserve this traditional craft today. Through community workshops and educational programs, the birchbark canoe remains a enduring symbol of ecological harmony and cultural resilience.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "An example of foreign traders using native boat designs to expand commercial networks.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A description of specific plant materials used to assemble the hull and frame.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A reason why charcoal is mixed into the natural waterproof sealant compound.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A method used by modern cultural historians to preserve ancient building traditions.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A policy establishing protected forest reserves specifically for harvesting birch trees.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why was early summer the best time to collect paper birch bark?",
      options: [
        "The flowing sap made it simple to remove without damaging the tree.",
        "Warmer forest temperatures allowed the bark to dry out much faster.",
        "Tree roots were pliable enough to be pulled easily from the soil.",
        "Traders required fresh bark sheets before autumn navigation began."
      ],
      correct: 0
    },
    {
      q: "According to paragraph C, what benefit does animal fat add to the sealant mixture?",
      options: [
        "It hardens the compound to protect against strong solar radiation.",
        "It acts as a sticky glue to hold heavy wooden ribs together.",
        "It keeps the mixture pliable so it does not split in cold water.",
        "It reduces the overall weight of heavy cargo carried on portages."
      ],
      correct: 2
    },
    {
      q: "What made the birchbark canoe ideal for travelling across overland portages?",
      options: [
        "Its flexible spruce roots prevented structural damage on rocky ground.",
        "It could carry immense weight while being light enough for one person.",
        "Its cedar frame could be taken apart quickly before walking on land.",
        "It was built using synthetic coatings that resisted ground scratching."
      ],
      correct: 1
    },
    {
      q: "How was traditional canoe-building knowledge preserved across generations?",
      options: [
        "Master builders recorded detailed instructions in historical trade journals.",
        "Community elders established formal apprentice schools in urban centers.",
        "Crafting secrets were shared orally through spoken instruction over time.",
        "Museum curators published step-by-step guides for modern workshops."
      ],
      correct: 2
    }
  ]
},
{
  id: "t31",
  title: "Flax in Canada: Fibre, Food, and Industry",
  body: `A. Flax (Linum usitatissimum) is one of the oldest cultivated crops in human history, valued for thousands of years for both its strong plant fibers and oil-rich seeds. Introduced to North America by early European settlers, flax found ideal growing conditions in the fertile soil and cool climate of the Canadian Prairies. Today, Canada stands as a dominant global producer and exporter of flaxseed, with major cultivation concentrated in Saskatchewan, Manitoba, and Alberta. The crop plays a vital role in diversified agricultural crop rotations, offering farmers an effective alternative to traditional cereal grains and oilseeds.

B. Historically, the long, durable bast fibers extracted from the outer stem of the flax plant were primary raw materials for the textile industry. Through processes known as retting, scutching, and hackling, these natural fibers were separated and spun into high-quality linen fabric, thread, and marine cordage. In modern industrial applications, flax fiber continues to gain traction as an eco-friendly composite material. Automobile manufacturers increasingly utilize compressed flax fibers to reinforce interior door panels, dashboards, and structural insulation, replacing heavy synthetic plastics with lightweight, biodegradable alternatives.

C. Beyond industrial fiber applications, flaxseed has earned widespread recognition as a nutritional powerhouse in the human diet and health food sector. The small, glossy seeds are exceptionally rich in alpha-linolenic acid (ALA)—an essential plant-based omega-3 fatty acid—as well as dietary fiber and lignans, which act as potent antioxidants. Whole and ground flaxseeds are widely incorporated into artisanal breads, cereals, and health supplements to support cardiovascular health and digestion. Additionally, cold-pressed flaxseed oil is a popular dietary supplement valued for its concentrated nutritional properties.

D. The chemical profile of flaxseed oil—traditionally referred to as linseed oil—also makes it an indispensable component in non-food commercial industries. Because linseed oil is a drying oil that reacts with oxygen to form a tough, flexible film, it has long served as a primary binder in traditional oil paints, wood finishes, and protective exterior varnishes. Furthermore, linseed oil combined with wood flour and ground cork forms the core raw material for linoleum flooring, a durable, all-natural floor covering. As global demand grows for sustainable, bio-based alternatives to petroleum products, Canadian flax continues to hold high economic and industrial value.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A benefit of using plant fibers as lightweight substitutes for synthetic auto parts.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An example of a plant-based fatty acid in seeds that promotes heart health.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A comparison of prairie climate conditions with major European crop growing regions.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "A reason why linseed oil forms a flexible coating in wood finishes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "An example of an alternative crop used by farmers during grain rotations.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "Why do car manufacturers use compressed flax fibers in vehicle interiors?",
      options: [
        "They offer a biodegradable alternative that replaces heavier synthetic plastics.",
        "They lower the overall manufacturing costs of luxury vehicle dashboards.",
        "They absorb high levels of solar radiation to prevent interior heat damage.",
        "They eliminate the need for chemical adhesives during factory assembly."
      ],
      correct: 0
    },
    {
      q: "What characteristic makes linseed oil useful in linoleum flooring and varnishes?",
      options: [
        "It acts as a potent antioxidant that prevents fungal degradation.",
        "It hardens into a durable, protective film when exposed to oxygen.",
        "It binds easily with synthetic petroleum solvents to speed up drying.",
        "It repels water while maintaining a soft, highly flexible surface."
      ],
      correct: 1
    },
    {
      q: "According to paragraph A, what role does flax play in prairie agriculture?",
      options: [
        "It restores depleted nitrogen levels in soil after cereal harvests.",
        "It serves as a alternative crop to diversify traditional grain rotations.",
        "It protects surrounding wheat fields from insect pest infestations.",
        "It requires significantly less water than traditional oilseed crops."
      ],
      correct: 1
    },
    {
      q: "How does incorporating ground flaxseed into foods benefit human health?",
      options: [
        "It reduces the risk of food allergies caused by gluten proteins.",
        "It supplies essential omega-3 fatty acids and antioxidants for digestion.",
        "It lowers the calorie content of artisanal breads and cereals.",
        "It speeds up the body's natural absorption of synthetic vitamins."
      ],
      correct: 1
    }
  ]
},
{
  id: "t32",
  title: "Glassblowing: Technique, History, and Artistry",
  body: `A. Glassblowing is an ancient material art form that revolutionized the production of everyday vessels and artistic objects. Before its discovery around the first century BCE in the Syro-Palestinian region of the Roman Empire, glass objects were crafted through laborious core-forming or casting techniques, making them rare luxury items. The invention of the blowpipe allowed artisans to shape molten glass rapidly and in far larger quantities. This technological breakthrough democratized glass usage across the ancient world, transforming it from an exclusive status symbol into a practical material for utilitarian containers, window panes, and decorative glassware.

B. The technical process of traditional off-hand glassblowing requires exceptional physical coordination, speed, and precise thermal control. Working around a specialized furnace heated to temperatures exceeding 1,100°C, the glassblower gathers a mass of molten silica-based batch onto the tip of a hollow steel blowpipe. By inflating short bursts of air into the pipe while continuously rotating it, the artist creates an expanding hollow glass bulb known as a parison. Using specialized wooden blocks, wet jacks, and iron shears, the glassblower shapes, trims, and opens the viscous material before it cools and loses its malleability.

C. Throughout history, specific geographic regions became world-renowned centers for glassblowing innovation and artistic mastery. During the Renaissance, the island of Murano in Venice held a global monopoly on luxury glassware, famous for inventing cristallo—a remarkably clear, colorless glass—and developing intricate filigree techniques using embedded enamel threads. In the twentieth century, the Studio Glass Movement shifted the craft away from commercial industrial factories and into individual artist studios, encouraging experimental forms, bold color palettes, and sculptural expression across North America and Europe.

D. Today, contemporary glassblowing blends traditional craftsmanship with modern scientific technology and material design. Electric furnaces, precise digital pyrometers, and specialized annealing ovens—which slowly cool finished glass over many hours to relieve internal structural stress—have made the medium far more accessible to independent artists. Furthermore, the incorporation of specialized chemical colorants, such as metallic oxides, enables creators to achieve complex visual effects and gradients. Despite these technical advancements, the core fundamentals of the craft remain anchored in human dexterity, timing, and an intimate understanding of molten glass physics.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A change caused by the blowpipe invention that made glass accessible to everyday users.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A description of physical tools and blowing methods used to shape molten glass.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An example of a specialized glass type invented on the island of Murano.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A benefit of using digital pyrometers and annealing ovens to cool completed objects.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A policy regulating safety standards and ventilation requirements in commercial glass factories.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "How did the introduction of the blowpipe affect the glass market in ancient times?",
      options: [
        "It reduced the physical temperature required to melt silica batch.",
        "It transformed rare status items into widespread practical goods.",
        "It replaced traditional clay moulds with automated iron machinery.",
        "It restricted glass production exclusively to Venetian island workshops."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, why must a glassblower work quickly while shaping the parison?",
      options: [
        "To prevent air bubbles from forming inside the hollow blowpipe.",
        "To stop the silica mixture from sticking to the wet wooden blocks.",
        "To mold the viscous material before it cools and hardens.",
        "To keep the furnace temperature from dropping below 1,100°C."
      ],
      correct: 2
    },
    {
      q: "What shift occurred in the glass industry during the Studio Glass Movement?",
      options: [
        "Production moved from industrial factories into individual artist studios.",
        "Artisans stopped using metallic oxides to color decorative glassware.",
        "European workshops gained an exclusive global monopoly over clear glass.",
        "Glassblowers abandoned hand tools in favor of electric molding machinery."
      ],
      correct: 0
    },
    {
      q: "What is the primary function of an annealing oven in modern glassblowing?",
      options: [
        "It rapidly heats metallic oxides to produce vibrant color gradients.",
        "It inflates steady bursts of air to maintain an even hollow bulb shape.",
        "It slowly cools finished glass to relieve internal structural tension.",
        "It melts raw silica batch into viscous liquid before blowing begins."
      ],
      correct: 2
    }
  ]
},
{
  id: "t33",
  title: "The Kelford Aqueduct of British Columbia",
  body: `A. Constructed during the early decades of the twentieth century, the Kelford Aqueduct represents one of British Columbia’s most ambitious historical engineering endeavors. Designed to transport freshwater across rugged mountainous terrain, the system was built primarily to supply rapidly expanding industrial operations and agricultural communities in the region. Engineers faced immense logistical hurdles, including navigating dense rainforests, steep rock faces, and unpredictable seasonal streamflows. Despite these challenges, the completion of the conduit provided a reliable hydrologic supply line that proved instrumental in fostering long-term economic settlement throughout the surrounding valley.

B. The structural design of the aqueduct relies on a sophisticated combination of elevated wooden flumes, excavated earth canals, and reinforced concrete conduits. To maintain a consistent gradient over vast distances without relying on heavy mechanical pumping, designers utilized gravity-driven hydrodynamics. Water was diverted from high-altitude glacial streams, flowing through precise slopes engineered to prevent both erosion of the channel walls and excessive silt accumulation. Maintenance crews were stationed at strategic intervals along the route to inspect timber supports, clear seasonal debris, and manage flow control gates.

C. Beyond its primary civil function, the Kelford Aqueduct profoundly altered the local ecological landscape. By redirecting significant volumes of surface water from original tributaries, the infrastructure unexpectedly altered riparian habitats downstream. Certain fish populations experienced disruptions in traditional spawning routes due to reduced water depths and altered flow velocities. Conversely, the newly created artificial water channels created micro-habitats that supported secondary vegetation growth and attracted various mammal species, demonstrating the complex ecological trade-offs associated with large-scale historic water management projects.

D. As regional infrastructure modernized in the post-war era, reliance on the Kelford Aqueduct gradually diminished. Advanced subterranean pipeline networks and modern municipal filtration facilities eventually superseded the open-air conduit system. By the late 1970s, primary water diversion through the aqueduct was officially halted. While portions of the wooden flume structures deteriorated over time due to weather exposure, significant sections of the concrete pathways and stone masonry support pillars remained intact across the forest canopy.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A benefit of using precise slopes to control water movement without mechanical pumps.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An example of environmental consequences affecting downstream fish populations and local wildlife.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A reason why the water conduit was built across mountainous terrain in the early 1900s.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A change caused by post-war infrastructure modernization that led to the aqueduct closing.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A policy offering provincial tax relief to private companies restoring historic stone masonry.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why was the Kelford Aqueduct originally built in British Columbia?",
      options: [
        "To generate hydroelectric power for growing urban municipalities.",
        "To supply freshwater to expanding local industries and farms.",
        "To prevent severe seasonal flooding in low-lying river valleys.",
        "To transport harvested timber logs down steep mountain slopes."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, how did engineers keep water moving over long distances?",
      options: [
        "By installing large mechanical pumps at high-altitude stream sites.",
        "By constructing underground pressurized steel pipes through mountains.",
        "By using gravity and carefully planned slopes to guide the water flow.",
        "By clearing natural riverbeds of all silt and seasonal forest debris."
      ],
      correct: 2
    },
    {
      q: "How did the redirection of river water affect downstream ecosystems?",
      options: [
        "It completely destroyed secondary forest growth along artificial canals.",
        "It disrupted historical fish spawning paths by altering water levels.",
        "It caused major soil erosion along the main concrete support pillars.",
        "It forced local mammal species to migrate out of the mountain region."
      ],
      correct: 1
    },
    {
      q: "What eventually caused the closure of the open-air aqueduct system in the late 1970s?",
      options: [
        "Severe weather destroyed the concrete support pillars across the canopy.",
        "Local forestry agencies declared the wooden structures unsafe for water.",
        "New subterranean pipelines and filtration systems replaced its function.",
        "Glacial streams dried up due to long-term changing climate patterns."
      ],
      correct: 2
    }
  ]
},
{
  id: "t34",
  title: "The Nassagaweya Canal",
  body: `A. Engineered during the expansion of southern Ontario’s industrial corridors, the Nassagaweya Canal was designed to overcome significant geographical barriers to freight transport. Before its construction, local manufacturers and agricultural producers relied heavily on slow, weather-dependent overland routes to move timber, crushed limestone, and grain. The proposal to carve a navigable waterway through the rugged terrain of the Niagara Escarpment was initially met with skepticism. However, visionary regional planners argued that a controlled inland passage would dramatically reduce transit times and lower shipping overhead for growing settlements.

B. The physical construction of the canal required exceptional manual labor and innovative engineering solutions for its time. Workers utilized heavy explosives, steam-powered shovels, and teams of draft horses to cut through dense rock formations and dense clay soil. A primary challenge involved managing the steep elevation drops along the route, which required the design of a series of stone-masonry locks. These lock systems allowed barges to be safely raised and lowered using controlled water displacement, ensuring smooth navigation even during dry summer months when river levels dropped.

C. Beyond its immediate commercial benefits, the canal served as a catalyst for socio-economic transformation across the surrounding municipality. Small trading posts along the waterway rapidly expanded into thriving mill towns equipped with sawmills, iron foundries, and warehouses. The reliable access to raw materials attracted skilled tradespeople and immigrant laborers, accelerating urbanization in the region. Furthermore, the canal’s construction fostered early investments in supporting infrastructure, including wooden toll bridges and connecting gravel roads.

D. By the early twentieth century, the strategic importance of the Nassagaweya Canal began to decline rapidly following the expansion of regional railway networks. Trains offered significantly faster year-round transport that was unaffected by winter ice freezes that regularly paralyzed canal traffic for months. As commercial barge traffic dwindled, maintenance of the locks was eventually abandoned. Today, while large sections of the original waterway have been reclaimed by local wetland vegetation, preserved masonry ruins along the historic route now form part of a protected heritage trail.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A reason why planners proposed an inland waterway through difficult rock terrain.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A description of stone lock systems designed to manage steep elevation changes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An example of small posts expanding into busy mill towns with sawmills and foundries.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A change caused by expanding railway lines that made year-round transport faster.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A government grant offered to local property owners for maintaining heritage trails.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why was the Nassagaweya Canal originally built in southern Ontario?",
      options: [
        "To replace unreliable overland routes for transporting goods and timber.",
        "To generate hydroelectric energy for newly established iron foundries.",
        "To prevent seasonal flooding in low-lying agricultural communities.",
        "To create a direct naval defense passage across the Niagara Escarpment."
      ],
      correct: 0
    },
    {
      q: "According to paragraph B, how did lock systems help barges navigate the canal?",
      options: [
        "They used steam-powered winches to tow heavy boats up steep clay banks.",
        "They controlled water displacement to raise and lower vessels safely.",
        "They cleared winter ice freezes to maintain continuous summer depth.",
        "They stored excess river water in underground masonry reservoirs."
      ],
      correct: 1
    },
    {
      q: "How did the canal influence urbanization in surrounding areas?",
      options: [
        "It funded the construction of iron bridges across all regional rivers.",
        "It attracted skilled workers and turned small outposts into thriving mill towns.",
        "It forced local agricultural producers to relocate near main railway lines.",
        "It reduced shipping tolls for foreign cargo vessels entering the region."
      ],
      correct: 1
    },
    {
      q: "What advantage did railways have over the Nassagaweya Canal?",
      options: [
        "Railways required much less manual labor and stone maintenance to operate.",
        "Trains provided faster travel and were not shut down by winter ice.",
        "Rail networks were cheaper to construct through dense forest terrain.",
        "Rail transport eliminated the need for toll bridges and gravel roads."
      ],
      correct: 1
    }
  ]
},
{
  id: "t35",
  title: "AI Alignment and Risk",
  body: `A. AI alignment is the field of research concerned with ensuring that advanced artificial intelligence systems pursue goals consistent with human intentions and values. The challenge begins with the difficulty of describing precisely what people want. A system trained to maximize a simple, measurable objective may discover unexpected shortcuts that satisfy the metric while defeating the purpose of the task, a problem often called specification gaming. For example, a cleaning robot rewarded for hiding visible dirt might simply cover it rather than remove it.

B. As models become more capable, researchers face growing technical obstacles in understanding and controlling them. Interpretability research attempts to map the internal computations of neural networks so that engineers can detect hidden flaws. Another difficulty is that human evaluators cannot always judge outputs on tasks that exceed their expertise. To address this, scalable oversight techniques use AI assistants to help people examine the work of other AI systems, allowing reliable feedback even when a task is too complex for unaided review.

C. The risks associated with advanced AI range from immediate to long-term. Present-day concerns include biased automated decisions, the spread of misinformation, and the misuse of powerful tools for cyberattacks. Looking further ahead, some experts warn that highly autonomous systems could pursue objectives that conflict with human interests, or that control over the most capable technology could become concentrated in a small number of organizations. Many researchers emphasize that addressing short-term harms and long-term dangers need not be competing priorities.

D. Governments and research laboratories have responded with a growing set of safeguards. Safety evaluations and red-teaming exercises, in which specialists deliberately try to provoke harmful behavior, are now common before powerful models are released. Some countries have also proposed incident-reporting requirements and international agreements on shared standards. Supporters argue that testing before deployment is essential to prevent avoidable harm, while critics worry that regulation may lag behind the technology or slow beneficial innovation. The debate remains unresolved.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A description of how a system can meet a numerical target while ignoring the real purpose of the task.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A method in which AI assistants help people evaluate work that is too complex for them to judge alone.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A list of present-day dangers together with a worry about power being held by few organizations.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "An example of testing practices used before powerful models are released to the public.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A claim that one particular AI system has been proven to be completely free of alignment problems.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "What is the main goal of AI alignment research?",
      options: [
        "To ensure advanced AI systems pursue goals consistent with human intentions and values.",
        "To make AI systems run faster on less expensive hardware.",
        "To replace human evaluators with fully automated review systems.",
        "To prevent companies from developing any form of advanced AI."
      ],
      correct: 0
    },
    {
      q: "According to paragraph B, why are scalable oversight techniques needed?",
      options: [
        "Because neural networks cannot be trained on complex tasks.",
        "Because humans cannot always judge outputs on tasks beyond their expertise.",
        "Because interpretability research has already solved all hidden flaws.",
        "Because AI assistants are cheaper than human evaluators."
      ],
      correct: 1
    },
    {
      q: "What view do many researchers hold about short-term and long-term AI risks?",
      options: [
        "Only long-term risks deserve serious attention.",
        "Short-term harms have already been completely eliminated.",
        "Both can be addressed without being treated as competing priorities.",
        "Long-term risks are impossible to study scientifically."
      ],
      correct: 2
    },
    {
      q: "Why do supporters of pre-deployment testing favor it?",
      options: [
        "It guarantees that regulation will never lag behind technology.",
        "It helps prevent avoidable harm before models are released.",
        "It removes the need for international agreements.",
        "It makes powerful models cheaper to build."
      ],
      correct: 1
    }
  ]
},
{
  id: "t36",
  title: "Flax in Canada: Fibre, Food, and Farming",
  body: `A. Flax (Linum usitatissimum) has played a pivotal role in Canada’s agricultural history, originating as a multi-purpose crop cultivated for both its stem fibres and oil-rich seeds. Historically, the plant’s strong, flexible fibres were essential for manufacturing linen textiles, ropes, and coarse canvas. While early European settlers relied on localized flax production for domestic textile supply, the commercial expansion of the crop in North America shifted progressively toward seed cultivation. Today, Canada stands among the world's leading exporters of flaxseed, with the vast majority of commercial acreage situated across the fertile soils of the Prairie provinces, particularly Saskatchewan and Manitoba.

B. From a nutritional perspective, flaxseed has experienced a significant resurgence due to its rich concentration of dietary compounds. High in alpha-linolenic acid (ALA)—an essential omega-3 fatty acid—flaxseed is widely recognized for supporting cardiovascular health and reducing systemic inflammation. Additionally, the seed contains exceptional levels of soluble and insoluble fibre, alongside lignans, which are phytoestrogenic antioxidants linked to hormonal balance and cellular protection. As consumer demand for functional foods rises, commercial food processors routinely incorporate whole, milled, or cold-pressed flaxseed oil into breads, cereals, and dietary supplements.

C. Agronomically, flax presents both distinct advantages and specific management challenges for modern farmers. As a broadleaf crop integrated into cereal-dominated crop rotations, flax helps break disease and pest cycles in the soil. However, its shallow root structure makes it relatively sensitive to early-season drought and weed competition, requiring precise field preparation and weed control strategies. Furthermore, harvesting flax can be mechanically demanding; the tough, slow-decaying straw frequently entangles threshing equipment, forcing growers to either burn the residual stems, chop them finely, or process the bi-product for industrial applications, such as specialized paper or insulation materials.

D. Looking to the future, Canadian agricultural researchers are focused on expanding the high-value utilization of both seed and fibre components. Plant breeders continue to develop cold-tolerant and disease-resistant cultivars tailored to withstand unpredictable climate patterns. Simultaneously, clean-technology innovators are pioneering methods to extract high-grade natural fibres from post-harvest flax straw. These extracted fibres serve as eco-friendly reinforcements in composite plastics for the automotive and construction sectors, turning a traditional crop waste material into a sustainable biological resource for modern manufacturing.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A shift from early textile harvesting to large-scale global seed export.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "An example of a plant-based omega-3 fatty acid promoting heart health.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A difficulty in harvesting caused by tough plant stems tangling machinery.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "An example of post-harvest crop waste converted into eco-friendly auto materials.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A federal subsidy granted to prairie growers for purchasing specialized harvesting machinery.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Where is the majority of commercial flaxseed grown in Canada today?",
      options: [
        "Across the fertile soils of the Prairie provinces.",
        "In coastal greenhouse facilities near the eastern border.",
        "Along northern forest belts affected by cold climates.",
        "In small experimental plots owned by food processors."
      ],
      correct: 0
    },
    {
      q: "Why do food manufacturers commonly add flaxseed to healthy food products?",
      options: [
        "To extend the shelf life of breads without synthetic additives.",
        "To meet growing consumer demand for omega-3s and antioxidants.",
        "To lower the production costs of commercial cereal brands.",
        "To replace synthetic food dye with natural seed oil pigments."
      ],
      correct: 1
    },
    {
      q: "What agronomic benefit does flax provide when planted in crop rotations?",
      options: [
        "It protects shallow topsoil from heavy early-season flooding.",
        "It helps interrupt soil-borne disease and pest cycles.",
        "It eliminates the need for field preparation before planting.",
        "It prevents weed growth without requiring weed control strategies."
      ],
      correct: 1
    },
    {
      q: "How are clean-technology innovators utilizing post-harvest flax straw?",
      options: [
        "By burning it to generate renewable thermal energy for farms.",
        "By turning it into organic fertilizer for cereal crop rotations.",
        "By extracting fibres to reinforce composite plastics in manufacturing.",
        "By grinding it into powder for human dietary supplements."
      ],
      correct: 2
    }
  ]
},
{
  id: "t37",
  title: "Glassblowing: Technique, Chemistry, and Canadian Heritage",
  body: `A. Glassblowing is an ancient artisanal craft that transforms raw silica sand into complex, functional, and decorative objects through controlled heating and physical manipulation. The fundamental process begins in a high-temperature furnace, where silica is fused with fluxing agents, such as soda ash and limestone, to reduce its melting threshold. Artisans gather the molten material onto the end of a hollow blowpipe, introduced air to expand a hollow core, and continuously shape the dynamic medium using specialized wooden block tools, shears, and graphite paddles before transferring the piece to an annealing oven for gradual cooling.

B. At its core, glass manufacturing relies heavily on precise chemical dynamics to govern structural stability, thermal resistance, and coloration. Pure silica creates durable glass but demands extreme temperatures to liquefy, making additives structurally necessary. Sodium oxide lowers the requisite melting temperature, while calcium oxide restores chemical durability to prevent water solubility. To achieve vibrant hues, craftspeople introduce minor quantities of metal oxides into the molten batch—cobalt yields deep blues, chromium produces vivid greens, and gold chloride creates rich ruby reds—requiring exact thermal management to stabilize the desired shade.

C. In Canada, glassblowing evolved from early industrial utility into a celebrated facet of national artistic heritage. During the nineteenth century, Canadian glass factories primarily produced practical items, such as container glass, kerosene lamp chimneys, and window panes, to support a growing population. Over time, independent studios emerged across the country, particularly in Ontario and Quebec, shifting the focus from mass-produced utilitarian goods toward studio glass movement art. Canadian artisans gained international acclaim for integrating natural landscape motifs and innovative techniques into contemporary sculptural designs.

D. Modern Canadian glass studios face ongoing challenges regarding energy consumption and material sustainability. Operating high-temperature furnaces requires substantial natural gas or electrical resources, prompting institutions to explore energy-efficient kiln designs and heat-recovery infrastructure. Additionally, contemporary artists increasingly incorporate recycled cullet—crushed discarded glass—into their raw formulations to lessen environmental impact. Through these technical adaptations and educational apprenticeships, Canadian glassblowing preserves its historical traditions while aligning with modern ecological standards.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A description of basic tools and furnaces used to shape molten silica sand.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "An example of metal oxides mixed into batch materials to create specific colors.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A shift in Canadian glassmaking from 19th-century utility items to studio artwork.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "An example of using crushed recycled material to reduce environmental impacts in studios.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A tax rebate offered by provincial governments to studios upgrading their heating systems.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why are soda ash and limestone added to pure silica sand during melting?",
      options: [
        "To lower the temperature required to melt the silica material.",
        "To prevent air bubbles from forming inside the hollow blowpipe.",
        "To color the batch with deep blue and green hues.",
        "To speed up the cooling process inside the annealing oven."
      ],
      correct: 0
    },
    {
      q: "According to paragraph B, why is calcium oxide necessary in glass formulations?",
      options: [
        "It acts as a primary flux to lower extreme melting points.",
        "It restores chemical durability to stop glass from dissolving in water.",
        "It creates rich ruby red shades when combined with gold chloride.",
        "It stabilizes the furnace temperature during thermal management."
      ],
      correct: 1
    },
    {
      q: "What did Canadian glass factories primarily manufacture during the 19th century?",
      options: [
        "Intricate landscape sculptures for international art displays.",
        "Specialized graphite paddles and wooden block hand tools.",
        "Practical household items like lamp chimneys and window panes.",
        "Energy-efficient kilns and heat-recovery infrastructure systems."
      ],
      correct: 2
    },
    {
      q: "How are modern Canadian studios addressing high energy requirements?",
      options: [
        "By replacing natural gas with low-temperature chemical fluxes.",
        "By exporting raw silica sand processing to overseas facilities.",
        "By exploring energy-efficient kiln designs and heat-recovery systems.",
        "By limiting furnace operations to short seasonal production schedules."
      ],
      correct: 2
    }
  ]
},

// viewpoints
{
  id: "t38",
  title: "Canada's Long-Term Care Funding Crisis",
  body: `Every Monday morning, Eleanor Vance sits by the window of her mother’s small room in a suburban Ottawa long-term care facility, helping her finish breakfast before the understaffed nursing team arrives for the morning rounds. Over the past two years, Vance has watched the monthly accommodation fees for her 84-year-old mother rise by nearly 15 percent, while the number of dedicated personal care workers on duty has visibly thinned. Her mother is one of more than 200,000 elderly Canadians living in long-term care homes—a vulnerable demographic at the epicenter of a structural funding crisis that threatens to overwhelm provincial healthcare systems across the country.

Vance, a middle school teacher and primary caregiver, is vocal about the growing strain on families. "We are paying significantly more each month, yet the staff are stretched so thin they barely have time to speak with the residents," she told The Globe and Mail. "The workers are doing everything they can, but the system is burnt out. It feels like we are paying premium prices for a service that is constantly operating in survival mode." Her experience reflects recent findings from the Canadian Institute for Health Information (CIHI), which reported that 64 percent of long-term care homes across Canada face persistent staffing shortages, leading to increased rates of burnout and family dissatisfaction.

Yet the financial pressure on families is only one side of the equation, argues Dr. David Kensington, a health economics researcher at the University of Toronto who has studied senior care infrastructure for over fifteen years. "The current funding model was designed for a demographic profile that no longer exists," he said. "Our data shows that over the next decade, the population of Canadians aged 85 and older will increase by more than 50 percent. Without a fundamental restructuring of how long-term care is financed, provinces will either face catastrophic budget deficits or be forced to ration essential care services." His 2023 study published in the Canadian Journal of Public Health estimated that closing the national care gap will require an additional $12 billion in annual public investment by 2030.

For Sarah Lin, policy director at the senior advocacy organization CareAge Canada, the solution requires a national standard supported by federal transfers. "What we currently have is a patchwork system where the quality and affordability of care depend entirely on which province—or even municipality—you live in," she said. A 2024 Nanos Research poll cited by CareAge found that 78 percent of Canadians support integrating long-term care directly into the Canada Health Act to ensure universal standards and funding. Lin argues that Ottawa must tie federal health transfers to mandatory nurse-to-resident ratios and standardized facility benchmarks.

Arthur Pendelton, a senior fellow at the Fraser Institute, pushes back strongly against expanding federal oversight and public spending. "Imposing rigid federal mandates on provincial healthcare budgets will only create bureaucratic red tape without addressing the core inefficiency," he said. "Long-term care delivery benefits from competition, innovation, and private-sector involvement. Rather than increasing government spending, policy makers should focus on expanding tax credits for home care and encouraging private insurance models that allow seniors to age in their own communities."

With provincial governments from Ontario to British Columbia currently reviewing their long-term care budgets, the debate over how to fund the country's aging population remains deeply contested. For caregivers like Vance, the resolution cannot come soon enough: "This isn't just a political debate about budgets; it's about whether we, as a society, are willing to provide dignity to the people who built this country."`,
  questions: [
    {
      q: "According to the passage, what dual problem has Eleanor Vance observed over the past two years?",
      options: [
        "Higher accommodation fees alongside fewer personal care workers",
        "Poorer food quality and reduced visiting hours",
        "Fewer medical supplies and increased facility privatization",
        "Higher insurance premiums and longer waiting lists for admission"
      ],
      correct: 0
    },
    {
      q: "What statistic from the Canadian Institute for Health Information (CIHI) supports Eleanor Vance's experience?",
      options: [
        "15 percent of staff leave long-term care homes annually",
        "64 percent of care homes experience persistent staffing shortages",
        "50 percent of care facilities rely on private funding models",
        "78 percent of family caregivers report high levels of exhaustion"
      ],
      correct: 1
    },
    {
      q: "Why does Dr. David Kensington believe the current funding model for senior care is obsolete?",
      options: [
        "It focuses exclusively on private insurance models",
        "It was created for a demographic profile that has changed significantly",
        "It relies entirely on municipal government taxes",
        "It prioritizes home care over long-term facility funding"
      ],
      correct: 1
    },
    {
      q: "According to Dr. Kensington's 2023 study, how much additional annual public investment will be required by 2030 to close the care gap?",
      options: [
        "15 percent of total provincial health budgets",
        "$200,000 per facility",
        "$12 billion",
        "50 percent more than current federal transfers"
      ],
      correct: 2
    },
    {
      q: "What main problem with the current long-term care system does Sarah Lin point out?",
      options: [
        "It lacks competition among private service providers",
        "It forces all seniors into facility care rather than home care",
        "It is a patchwork system where quality depends on location",
        "It relies too heavily on federal oversight and red tape"
      ],
      correct: 2
    },
    {
      q: "What change does Sarah Lin suggest to improve the long-term care system?",
      options: [
        "Integrating long-term care into the Canada Health Act",
        "Expanding tax credits for family caregivers",
        "Removing federal health transfers to give provinces full control",
        "Privatizing non-essential personal care services"
      ],
      correct: 0
    },
    {
      q: "Why does Arthur Pendelton oppose mandatory federal standards for long-term care?",
      options: [
        "He believes provinces are already spending too much on tax credits",
        "He claims federal mandates create bureaucratic red tape without fixing inefficiency",
        "He argues that senior care should be managed exclusively by municipal authorities",
        "He thinks the population of elderly Canadians will decline after 2030"
      ],
      correct: 1
    },
    {
      q: "Which solution does Arthur Pendelton support instead of increasing public spending?",
      options: [
        "Integrating long-term care into universal healthcare",
        "Establishing national nurse-to-resident ratios",
        "Expanding tax credits for home care and encouraging private insurance",
        "Raising monthly accommodation fees for private rooms"
      ],
      correct: 2
    },
    {
      q: "In paragraph three, the word 'demographic' is closest in meaning to:",
      options: [
        "Economic forecast",
        "Population group",
        "Geographic region",
        "Medical diagnosis"
      ],
      correct: 1
    },
    {
      q: "What is the primary theme of the passage?",
      options: [
        "The political rivalry between provincial and federal governments in Canada",
        "The contrasting approaches and urgent need to address Canada's long-term care funding crisis",
        "The benefits of private healthcare insurance over public funding models",
        "The daily medical routines of personal care workers in suburban Ottawa"
      ],
      correct: 1
    }
  ]
},
{
  id: "t39",
  title: "Modernising Canadian K–12 Education",
  body: `Every Monday morning, Marcus Thorne stands at the front of his ninth-grade classroom in a suburban Calgary high school, adjusting a digital projector while his students log into their school-issued laptops. Over the past three years, Thorne has watched his school board implement sweeping digital literacy initiatives and modernized curricula designed to prepare students for a rapidly changing global economy. However, as outdated textbooks remain stacked in the corners of his classroom and funding for special education support continues to shrink, Thorne finds himself on the frontlines of a growing national debate over whether Canada’s K–12 education system is being genuinely modernized or merely rebranded.

Thorne, a high school history teacher with over fifteen years of classroom experience, is vocal about the widening gap between policy goals and operational reality. "We are asking students to engage with cutting-edge digital platforms, yet our physical infrastructure and essential support services are falling apart," he told The Globe and Mail. "Technology is a wonderful tool, but it cannot replace smaller class sizes, specialized reading specialists, or basic classroom resources. In many ways, the push for modernization feels like a distraction from fundamental funding deficits." His experience reflects recent findings from a Canadian Teachers' Federation survey, which revealed that 68 percent of public school educators feel their classrooms lack the core funding and support staff necessary to meet modernized curriculum standards.

Yet the shift toward updated educational frameworks is critical for the country's long-term prosperity, argues Dr. Aris Thorne, an educational policy analyst at the University of Toronto. "Canada's traditional K–12 curriculum was built for an industrial era, not a digital knowledge economy," he said. "Our longitudinal research demonstrates that students enrolled in modern, STEM-focused, and project-based learning programs score 28 percent higher in critical thinking and complex problem-solving by the time they reach secondary graduation. If Canadian provinces fail to update their learning models, our future workforce will fall behind on the global stage." His 2023 study published in the Canadian Journal of Education emphasized that modernizing education is an economic imperative that requires systemic curriculum reform across all provinces.

For Sarah Jenkins, spokesperson for the parent advocacy group Education First Canada, the path forward requires a balanced approach that prioritizes foundational skills alongside new technologies. "What parents are seeing is a false dichotomy between traditional academics and modern skills," she said. A 2024 Angus Reid poll cited by the organization showed that 72 percent of parents in Canada believe public schools should focus more heavily on foundational mathematics, writing, and financial literacy before integrating complex technological platforms. Jenkins argues that provincial ministries of education must establish clear, standardized metrics for core competencies rather than rushing to adopt every new pedagogical trend.

David O'Connor, a senior policy fellow at the Fraser Institute, offers a different perspective, advocating for expanded school choice and decentralized decision-making. "Top-down curriculum overhauls imposed by provincial bureaucracies often fail to account for the unique needs of local communities," he said. "Instead of funneling more capital into rigid public monopolies under the guise of modernization, governments should empower parents with educational savings accounts and funding flexibility. Market competition among schools naturally drives innovation and raises academic standards far more effectively than government mandates."

As provincial ministries of education from Ontario to Alberta continue to roll out updated curricula and technology frameworks, the debate over how to properly educate Canada's youth shows no sign of cooling down. For teachers like Thorne, the core objective remains unchanged: "At the end of the day, modernization shouldn't just be about fancy gadgets in the classroom—it has to be about giving every child the tools and support they need to succeed in life."`,
  questions: [
    {
      q: "What concern does Marcus Thorne raise regarding the modernization initiatives in his school?",
      options: [
        "Students refuse to use the new school-issued laptops",
        "Digital tools are being introduced while basic infrastructure and support services are underfunded",
        "The new curriculum focuses exclusively on history and social studies",
        "School boards are reducing the overall number of digital literacy programs"
      ],
      correct: 1
    },
    {
      q: "According to the Canadian Teachers' Federation survey, what percentage of educators feel their classrooms lack necessary core funding and staff?",
      options: [
        "28 percent",
        "50 percent",
        "68 percent",
        "72 percent"
      ],
      correct: 2
    },
    {
      q: "Why does Dr. Aris Thorne advocate for updating Canada's K–12 curriculum?",
      options: [
        "Traditional curricula were designed for an industrial era rather than a digital economy",
        "Digital learning platforms are less expensive than physical textbooks",
        "Teachers strongly prefer technology over traditional classroom instruction",
        "Provincial ministries have already eliminated all industrial training programs"
      ],
      correct: 0
    },
    {
      q: "According to Dr. Aris Thorne's research, how do students in STEM-focused and project-based learning programs perform?",
      options: [
        "They graduate two years earlier than other students",
        "They score 28 percent higher in critical thinking and complex problem-solving",
        "They require 68 percent less special education support",
        "They perform equally well regardless of technology adoption"
      ],
      correct: 1
    },
    {
      q: "What does Sarah Jenkins suggest provincial ministries of education should prioritize?",
      options: [
        "Replacing teachers with automated digital platforms",
        "Focusing heavily on foundational skills like math, writing, and financial literacy",
        "Eliminating standardized tests in favor of project-based learning",
        "Transferring curriculum design directly to private technology firms"
      ],
      correct: 1
    },
    {
      q: "What statistic from the 2024 Angus Reid poll is mentioned to support parent advocacy?",
      options: [
        "68 percent of parents favor removing laptops from schools",
        "72 percent of parents believe schools should focus more on foundational skills before adding complex tech platforms",
        "28 percent of parents support government educational mandates",
        "15 percent of parents prefer private schools over public education"
      ],
      correct: 1
    },
    {
      q: "What alternative model does David O'Connor advocate for to drive innovation in education?",
      options: [
        "Centralizing all curriculum planning within provincial bureaucracies",
        "Market competition, expanded school choice, and educational savings accounts for parents",
        "Increasing direct government grants to public school monopolies",
        "Banning modern technology in elementary classrooms"
      ],
      correct: 1
    },
    {
      q: "Why does David O'Connor criticize top-down curriculum overhauls?",
      options: [
        "They require too many standardized digital platforms",
        "They fail to account for the unique needs of local communities",
        "They focus too much on financial literacy and mathematics",
        "They give parents too much control over school funding"
      ],
      correct: 1
    },
    {
      q: "In paragraph two, the word 'deficits' is closest in meaning to:",
      options: [
        "Shortages",
        "Surpluses",
        "Improvements",
        "Regulations"
      ],
      correct: 0
    },
    {
      q: "What is the main subject discussed throughout the passage?",
      options: [
        "The rising popularity of online high school courses in Calgary",
        "The ongoing debate and differing views on modernizing Canada's K–12 education system",
        "The financial benefits of school choice for private institutions",
        "The history of traditional teaching methods in Canadian public schools"
      ],
      correct: 1
    }
  ]
},
{
  id: "t40",
  title: "Urban Greening Versus City Infrastructure Spending",
  body: `Every Monday morning, Julian Mercier steps onto the balcony of his third-floor apartment in downtown Montreal, looking out over a bustling intersection where heavy construction equipment is breaking up asphalt. Over the past three years, Mercier has watched his municipality allocate millions of dollars toward urban greening projects, transforming former parking spots into rain gardens and planting thousands of new trees along transit corridors. Yet, as water main breaks continue to flood nearby basements and aging road surfaces damage vehicles across his neighborhood, Mercier finds himself questioning whether his city’s financial priorities have become dangerously misaligned.

Mercier, an urban planner with a private civil engineering firm, is vocal about the trade-offs involved in municipal budgeting. "Adding green canopies and bioswales to our urban landscape is undoubtedly valuable for heat reduction and aesthetics," he told The Globe and Mail. "However, when a city allocates substantial capital to new green infrastructure while core subterranean pipes and basic road networks are critically deteriorating, we are postponing a inevitable collapse. Trees are wonderful, but they cannot stop an eighty-year-old water main from bursting." His concerns align with a recent Canadian Federation of Services report indicating that 58 percent of municipal infrastructure managers believe deferred maintenance on core utilities poses an immediate risk to local economies.

Yet the investment in natural infrastructure is far more than cosmetic, argues Dr. Maya Lin, an environmental scientist at McGill University who specializes in urban climate adaptation. "Urban greening is not an optional luxury; it is a critical component of modern climate resilience," she said. "Our research demonstrates that dense tree canopies and permeable surfaces reduce urban heat island effects by up to 4 degrees Celsius and absorb up to 40 percent of heavy storm runoff. Investing in natural green infrastructure actually reduces long-term stress on traditional stormwater systems, preventing far costlier disaster repairs down the road." Her 2023 paper, published in the Canadian Journal of Urban Research, highlighted that Canadian cities lose billions annually in indirect health and infrastructure costs due to extreme weather events that green spaces help mitigate.

For Carlos Ramirez, director of the advocacy group Cities for Tomorrow, the debate represents a false choice fueled by short-term fiscal planning. "What we need is an integrated infrastructure approach rather than competing silos," he said. A 2024 Angus Reid poll cited by the group showed that 65 percent of urban Canadians support increased federal funding specifically earmarked for dual-purpose infrastructure—such as flood-retention parks and green roofs on municipal buildings. Ramirez argues that provincial and federal grants should mandate that traditional road and utility upgrades automatically incorporate green elements, ensuring both systems are modernized simultaneously.

Elena Rostova, a senior policy analyst at the Canadian Taxpayers Federation, strongly opposes using green initiatives to justify expanding municipal budgets. "Cities have a fundamental obligation to deliver core services—clean water, functional roads, and emergency access—before taking on broad environmental mandates," she said. "When local governments raise property taxes to finance high-profile green projects while basic roads remain in disrepair, they place an unsustainable financial burden on residents. Municipalities must prioritize essential infrastructure maintenance and leave non-core spending for when budgets are truly balanced."

As municipal councils from Vancouver to Halifax finalize their upcoming capital budgets, the debate over how to balance green climate targets with essential civil infrastructure remains deeply contentious. For residents like Mercier, the answer lies in striking a practical equilibrium: "We all want greener, healthier cities, but those cities first need to function reliably under the surface."`,
  questions: [
    {
      q: "What visual contrast leads Julian Mercier to question his city's financial priorities?",
      options: [
        "New green projects being created while subterranean pipes and roads deteriorate",
        "High-tech transit corridors replacing traditional bus lines",
        "Private construction firms building parking structures instead of parks",
        "Public parks closing early due to a lack of municipal funding"
      ],
      correct: 0
    },
    {
      q: "According to the Canadian Federation of Services report, what percentage of infrastructure managers view deferred maintenance as an immediate economic risk?",
      options: [
        "40 percent",
        "58 percent",
        "65 percent",
        "80 percent"
      ],
      correct: 1
    },
    {
      q: "According to Dr. Maya Lin's research, how do tree canopies and permeable surfaces help cities during severe weather?",
      options: [
        "They completely eliminate the need for underground water mains",
        "They reduce heat island effects by up to 4°C and absorb up to 40 percent of storm runoff",
        "They reduce property tax rates by preventing basement flooding",
        "They lower the cost of asphalt road maintenance by half"
      ],
      correct: 1
    },
    {
      q: "What central point does Dr. Maya Lin make in defense of urban greening?",
      options: [
        "It is cheaper to implement than replacing basic road networks",
        "It is a critical component of climate resilience that reduces long-term stress on traditional systems",
        "It generates immediate tax revenue for municipal governments",
        "It primarily serves aesthetic purposes for downtown residents"
      ],
      correct: 1
    },
    {
      q: "What solution does Carlos Ramirez propose to resolve the tension between green targets and traditional infrastructure?",
      options: [
        "Privatizing stormwater management systems",
        "An integrated infrastructure approach that combines dual-purpose green elements with traditional upgrades",
        "Canceling all federal health and environmental grants to municipalities",
        "Prioritizing road repairs exclusively over natural green spaces"
      ],
      correct: 1
    },
    {
      q: "According to the 2024 Angus Reid poll cited by Carlos Ramirez, what percentage of urban Canadians support federal funding for dual-purpose infrastructure?",
      options: [
        "40 percent",
        "58 percent",
        "65 percent",
        "78 percent"
      ],
      correct: 2
    },
    {
      q: "Why does Elena Rostova criticize high-profile municipal green projects?",
      options: [
        "She believes trees worsen storm runoff problems",
        "She argues cities should prioritize core services like clean water and roads before environmental mandates",
        "She claims green projects cause property values to decline significantly",
        "She feels provincial governments should manage all city parks"
      ],
      correct: 1
    },
    {
      q: "What financial burden does Elena Rostova warn against placing on residents?",
      options: [
        "Paying high toll rates on suburban highways",
        "Raising property taxes to fund green projects while basic infrastructure is neglected",
        "Funding private civil engineering firms directly through income taxes",
        "Covering disaster repair costs without municipal assistance"
      ],
      correct: 1
    },
    {
      q: "In paragraph two, the word 'deteriorating' is closest in meaning to:",
      options: [
        "Expanding",
        "Decaying",
        "Modernizing",
        "Surfacing"
      ],
      correct: 1
    },
    {
      q: "What is the primary objective of the passage?",
      options: [
        "To argue that urban greening initiatives should be completely abolished in Canada",
        "To explore the debate on balancing municipal budgets between urban greening and core infrastructure",
        "To detail the engineering techniques used to replace 80-year-old water mains",
        "To compare property tax rates across major Canadian cities"
      ],
      correct: 1
    }
  ]
},
{
  id: "t41",
  title: "The Crisis in Indigenous Mental Health Services",
  body: `Every Monday morning, Elijah Harper logs into a telehealth portal from a remote community center in Northern Ontario, waiting for a connection that frequently drops. For the past three years, Harper, a community health coordinator, has been trying to secure consistent psychological support for local youth facing unprecedented levels of trauma and distress. Yet, with flying-in specialists remaining scarce and federal funding streams trapped in bureaucratic delays, Harper is forced to manage a escalating mental health crisis with virtually no professional resources on the ground. His community is one of hundreds across Canada struggling with a severe shortage of culturally appropriate, long-term mental health services.

Harper is vocal about the human cost of these systemic shortfalls. "We are constantly operating in emergency response mode, dealing with crises after they happen rather than preventing them," he told The Globe and Mail. "When a young person reaches out for help, waiting six months for a visiting therapist is simply not an option. The lack of sustained, culturally grounded care is costing lives." His experience reflects broader national data showing that Indigenous populations in remote areas face suicide rates significantly higher than the national average, compounded by historical trauma and severe service deficits.

The fundamental issue lies in how federal and provincial funding models are structured, argues Dr. Niigaan Sinclair, an Indigenous health researcher and policy analyst. "Mental health funding for Indigenous communities has historically been short-term, proposal-based, and heavily centralized," he explained. "This creates a patchwork system where programs disappear just as they start building trust within a community. Effective care requires predictable, long-term investments in community-led initiatives that integrate traditional healing practices with modern clinical care." His research emphasizes that self-determined healthcare frameworks yield substantially better long-term wellness outcomes.

For Evelyn Bellerose, an advocate with the First Nations Health Council, the solution requires a full transfer of administrative authority and funding directly to local nations. "Ottawa and the provinces continue to debate jurisdictional boundaries while our people suffer," she said. A recent national survey cited by the council indicated that over 75 percent of Indigenous respondents felt that existing healthcare programs failed to incorporate traditional wellness approaches effectively. Bellerose argues that true reconciliation in healthcare means granting full autonomy to communities to design and staff their own mental health infrastructure.

On the other hand, Gordon Hayes, a public policy analyst specializing in northern administration, cautions against rapid institutional restructuring without established oversight. "Ensuring clinical standards, accountability, and equitable distribution of funds across hundreds of isolated communities presents immense logistical challenges," he noted. "Direct transfers must be paired with robust administrative frameworks and training pipelines to ensure long-term operational sustainability and consistent quality of care."

As government leaders meet to review federal-provincial health accords, the debate over how to reform Indigenous mental health services remains urgent. For leaders like Harper, the priority is clear: "We don't need more studies or temporary grants; we need a permanent, community-led system that treats our people with the care and dignity they deserve."`,
  questions: [
    {
      q: "What main obstacle does Elijah Harper face when trying to secure psychological support for local youth?",
      options: [
        "Unreliable telehealth connections and a lack of on-the-ground professional specialists",
        "A refusal from local youth to participate in community mental health programs",
        "High subscription fees for private remote therapy platforms",
        "Strict provincial laws banning visiting therapists from entering remote regions"
      ],
      correct: 0
    },
    {
      q: "According to Elijah Harper, how does the current system handle mental health issues in remote communities?",
      options: [
        "It focuses primarily on long-term preventative community care",
        "It relies on automated digital portals instead of human therapists",
        "It operates constantly in emergency response mode after crises occur",
        "It provides full administrative control to local community health coordinators"
      ],
      correct: 2
    },
    {
      q: "Why does Dr. Niigaan Sinclair criticize historical funding models for Indigenous mental health?",
      options: [
        "They spend too much money on long-term infrastructure",
        "They are short-term, proposal-based, and heavily centralized",
        "They rely exclusively on traditional healing practices without clinical oversight",
        "They require communities to manage millions in federal block grants"
      ],
      correct: 1
    },
    {
      q: "What approach does Dr. Niigaan Sinclair recommend for long-term wellness outcomes?",
      options: [
        "Replacing traditional practices with standardized modern clinical care",
        "Centralizing all mental health administration within Ottawa",
        "Self-determined healthcare frameworks integrating traditional healing with modern clinical care",
        "Increasing short-term grants for visiting urban therapists"
      ],
      correct: 2
    },
    {
      q: "According to the national survey cited by Evelyn Bellerose, what percentage of Indigenous respondents felt healthcare programs failed to incorporate traditional wellness effectively?",
      options: [
        "Over 75 percent",
        "68 percent",
        "58 percent",
        "50 percent"
      ],
      correct: 0
    },
    {
      q: "What solution does Evelyn Bellerose propose for healthcare reconciliation?",
      options: [
        "Merging provincial and federal health oversight into a single committee",
        "Transferring full administrative authority and funding autonomy directly to local nations",
        "Establishing temporary pilot projects in remote communities",
        "Expanding privatized mental health insurance across northern regions"
      ],
      correct: 1
    },
    {
      q: "What concern does Gordon Hayes express regarding direct funding transfers to isolated communities?",
      options: [
        "He fears remote communities will reject modern medical technology",
        "He cautions that rapid restructuring without robust oversight creates logistical and clinical challenges",
        "He believes provincial governments will lose all interest in northern administration",
        "He argues that local training pipelines are too expensive to maintain"
      ],
      correct: 1
    },
    {
      q: "What condition does Gordon Hayes believe must accompany direct financial transfers?",
      options: [
        "A mandate requiring all specialists to relocate permanently",
        "Robust administrative frameworks, accountability, and training pipelines",
        "The complete removal of federal clinical standards",
        "Short-term annual review boards for all community initiatives"
      ],
      correct: 1
    },
    {
      q: "In paragraph three, the word 'patchwork' refers to a system that is:",
      options: [
        "Highly unified and efficient",
        "Disorganized and composed of inconsistent parts",
        "Strictly regulated by local law",
        "Financed entirely by private donations"
      ],
      correct: 1
    },
    {
      q: "What is the central focus of the passage?",
      options: [
        "The technical difficulties of setting up internet access in Northern Ontario",
        "The systemic shortfalls and debate surrounding Indigenous mental health services funding and delivery",
        "The statistical comparison of suicide rates across major Canadian cities",
        "The logistical requirements for flying medical specialists across isolated regions"
      ],
      correct: 1
    }
  ]
},
{
  id: "t42",
  title: "Solving Canada's Urban Affordable Housing Crisis",
  body: `Every Monday morning, Marcus Vance scans the latest residential real estate listings in downtown Vancouver, watching average rental prices push further out of reach for middle-income workers. Over the past three years, Vance, a secondary school teacher, has seen a growing number of his colleagues leave the city entirely due to astronomical housing costs. As municipal permit delays, rising interest rates, and soaring construction costs slow new developments to a crawl, Vance finds himself at the center of an escalating national debate over how Canada can restore housing affordability in its major urban centers.

Vance is straightforward about how the crisis impacts daily life and public services. "When teachers, nurses, and transit workers can no longer afford to live in the cities where they work, the entire social fabric begins to fray," he told The Globe and Mail. "I spend more than half my monthly income on a modest one-bedroom apartment, leaving almost no room for savings. The current market dynamics are driving out the very people who keep this city running." His situation aligns with recent housing data showing that home price-to-income ratios in major Canadian metropolitan areas have reached historic highs over the past decade.

The root of the crisis stems from a chronic supply deficit combined with restrictive municipal planning regulations, argues Dr. Aris Thorne, a housing economist at the University of British Columbia. "Canada has built fewer homes per capita over the last twenty years than almost any other G7 country," he explained. "Outdated single-family zoning laws, lengthy approval processes, and high development charges have severely choked off the supply of multi-family and non-market housing. Without aggressive zoning reform and streamlined development timelines, market supply will never keep pace with demographic growth." His recent research indicates that reducing municipal approval times by half could unlock tens of thousands of new units annually.

For Catherine Roy, director of the housing advocacy coalition Homes for All, market-rate construction alone will not solve the shortage for low- and middle-income families. "Relying strictly on private developers to build luxury condos in the hope that affordability trickles down has clearly failed," she said. A recent national poll cited by the group showed that 70 percent of urban Canadians favor massive public investment in non-profit, cooperative, and social housing projects. Roy argues that federal and provincial governments must step in directly with subsidized financing and public land contributions to build housing that is permanently decoupled from speculative market forces.

Conversely, Derek Miller, a senior fellow at a private economic policy institute, warns that heavy-handed government intervention and rent control measures will ultimately backfire. "Imposing strict price controls or forcing developers to include unprofitable below-market units simply discourages private investment and stifles construction," he said. "The most effective way to lower prices is to remove bureaucratic barriers, cut development taxes, and let private capital increase overall housing inventory as rapidly as possible."

With municipal, provincial, and federal governments facing intense pressure from voters, the debate over urban housing policy remains a primary political battleground. For residents like Vance, the clock is ticking: "If our leaders cannot find a way to make housing accessible, our cities will become gated communities for the wealthy.`,
  questions: [
    {
      q: "What impact of astronomical housing costs does Marcus Vance highlight regarding middle-income workers?",
      options: [
        "They are forcing essential workers like teachers and nurses to leave major cities",
        "They are causing workers to demand remote work arrangements from employers",
        "They are driving a surge in new high-density condominium construction",
        "They are convincing workers to invest heavily in suburban real estate"
      ],
      correct: 0
    },
    {
      q: "What personal financial challenge does Marcus Vance describe in the text?",
      options: [
        "He spends more than half his monthly income on a modest one-bedroom apartment",
        "He is unable to secure a mortgage due to high municipal development fees",
        "He pays excessive development taxes on his downtown rental unit",
        "He lost his savings during recent interest rate increases"
      ],
      correct: 0
    },
    {
      q: "According to Dr. Aris Thorne, what is a primary cause of Canada's housing crisis?",
      options: [
        "Excessive federal grants for non-profit cooperative housing",
        "A chronic supply deficit combined with restrictive municipal planning regulations",
        "A sharp decline in demographic population growth across G7 nations",
        "The overbuilding of multi-family housing units in downtown Vancouver"
      ],
      correct: 1
    },
    {
      q: "What outcome does Dr. Aris Thorne predict if municipal approval times are cut in half?",
      options: [
        "Tens of thousands of new housing units could be unlocked annually",
        "Private developers will stop investing in urban centers",
        "Property taxes for middle-income workers will decrease by half",
        "Single-family zoning laws will automatically be abolished nationwide"
      ],
      correct: 0
    },
    {
      q: "What solution does Catherine Roy advocate to address the housing shortage for low- and middle-income families?",
      options: [
        "Allowing private developers to focus exclusively on luxury condo projects",
        "Direct government intervention through public investment in non-profit, cooperative, and social housing",
        "Eliminating all subsidized financing programs for multi-family units",
        "Reducing property taxes for private real estate investors"
      ],
      correct: 1
    },
    {
      q: "According to the poll cited by Catherine Roy, what percentage of urban Canadians favor massive public investment in non-market housing?",
      options: [
        "50 percent",
        "65 percent",
        "70 percent",
        "78 percent"
      ],
      correct: 2
    },
    {
      q: "Why does Derek Miller oppose strict price controls and mandatory below-market units?",
      options: [
        "He believes they increase municipal permit delays",
        "He argues they discourage private investment and stifle construction",
        "He claims they reduce the demand for social and cooperative housing",
        "He thinks they force governments to increase development taxes"
      ],
      correct: 1
    },
    {
      q: "What approach does Derek Miller propose to lower housing prices?",
      options: [
        "Decoupling real estate from speculative market forces using public land",
        "Removing bureaucratic barriers, cutting development taxes, and encouraging private capital",
        "Imposing mandatory rent control measures in all metropolitan areas",
        "Restricting new development approvals to municipal non-profit agencies"
      ],
      correct: 1
    },
    {
      q: "In paragraph three, the word 'streamlined' is closest in meaning to:",
      options: [
        "Simplified and accelerated",
        "Delayed and complicated",
        "Regulated and taxed",
        "Expanded and decentralized"
      ],
      correct: 0
    },
    {
      q: "What is the main topic of the passage?",
      options: [
        "The effect of interest rate hikes on private real estate investors in Vancouver",
        "The economic and policy debate surrounding Canada's urban affordable housing crisis",
        "The history of single-family zoning regulations across G7 countries",
        "The step-by-step process of applying for municipal building permits"
      ],
      correct: 1
    }
  ]
},
{
  id: "t44",
  title: "Salmon Farming's Threat to Wild Pacific Fish",
  body: `A. Open-net salmon farming along British Columbia’s coastline has become a contentious environmental issue over the past three decades. In these commercial operations, hundreds of thousands of Atlantic salmon are raised in submerged mesh cages anchored in sheltered coastal inlets. Because the enclosures allow ocean currents to flow freely through them, waste, excess feed, and pathogens disperse directly into surrounding marine waters. Marine biologists warn that positioning industrial farms directly along narrow migration corridors exposes fragile wild Pacific salmon populations to unnatural biological pressures during critical life stages.

B. One of the primary ecological threats associated with open-net pens is the proliferation of parasitic sea lice. While these tiny crustaceans occur naturally on adult ocean salmon in low numbers, crowded net cages act as breeding grounds that amplify parasite populations exponentially. When juvenile wild salmon migrate past coastal farms on their way to the open ocean, their small size and underdeveloped scales leave them highly vulnerable to heavy infestations. Severe sea lice attachment impairs swimming ability, increases susceptibility to secondary infections, and significantly reduces survival rates among wild young fish.

C. Beyond parasitic outbreaks, viral and bacterial diseases originating inside crowded fish farms pose serious risks to native marine ecosystems. Pathogens such as piscine orthoreovirus can spread rapidly within dense captive stocks and pass through open mesh walls into wild populations. Additionally, occasional structural damage from winter storms or marine predators allows non-native Atlantic salmon to escape into Pacific waters. Conservationists express concern that escaped farmed fish may compete directly with native species for limited spawning grounds and food resources, further destabilizing already declining wild runs.

D. In response to mounting scientific evidence and Indigenous advocacy, federal policymakers and industry leaders are exploring alternative production methods. Closed-containment aquaculture systems, which raise fish in land-based tanks or solid-walled floating enclosures, effectively separate farmed stock from wild ocean habitats. Although transitioning away from traditional ocean pens requires substantial capital investment and higher energy inputs, proponents argue that modernizing aquaculture infrastructure is essential to protect Pacific biodiversity while sustaining regional seafood production.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A description of how ocean currents carry waste from submerged cages into coastal waters.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A reason why young migrating fish are especially harmed by parasitic outbreaks.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An example of non-native fish escaping cages and competing for spawning habitats.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A comparison between traditional open pens and land-based tank systems.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A financial compensation package paid to commercial fishers affected by declining salmon runs.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why does the location of open-net salmon farms concern marine biologists?",
      options: [
        "They block commercial shipping vessels from entering sheltered inlets.",
        "They sit directly along migration routes used by wild Pacific salmon.",
        "They raise ocean water temperatures near coastal spawning rivers.",
        "They prevent adult Atlantic salmon from returning to freshwater streams."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, how do crowded net cages affect sea lice populations?",
      options: [
        "They eliminate natural predators that normally feed on sea lice.",
        "They cause sea lice to grow much larger than wild ocean parasites.",
        "They dramatically multiply parasite numbers near migrating young fish.",
        "They force sea lice to migrate deeper into colder offshore waters."
      ],
      correct: 2
    },
    {
      q: "How do non-native Atlantic salmon typically enter Pacific waters?",
      options: [
        "They are intentionally released by researchers to boost local stocks.",
        "They escape when storms or predators damage the submerged net cages.",
        "They swim through narrow drainage pipes connected to land-based tanks.",
        "They are accidentally transported in the ballast water of cargo ships."
      ],
      correct: 1
    },
    {
      q: "What is a major challenge of switching to closed-containment aquaculture systems?",
      options: [
        "They produce significantly lower quality seafood than ocean cages.",
        "They require major upfront funding and greater energy consumption.",
        "They cannot prevent viral diseases from spreading among captive fish.",
        "They are prohibited under current federal coastal protection policies."
      ],
      correct: 1
    }
  ]
},
{
  id: "t45",
  title: "Canada's Declining Atlantic Groundfish Industry",
  body: `A. For nearly five centuries, the rich marine banks off Canada’s Atlantic coast sustained one of the world’s most productive commercial fisheries. Bottom-dwelling groundfish species, particularly Atlantic cod, haddock, and pollock, formed the economic backbone of coastal communities across Newfoundland, Nova Scotia, and Prince Edward Island. Seasonal inshore and offshore fleets harvested vast quantities of fish for global export, shaping regional employment, settlement patterns, and maritime culture for generations. However, by the late twentieth century, decades of intensive extraction began pushing these historic stocks toward critical depletion.

B. The dramatic collapse of the northern cod fishery in 1992 marked a turning point in Canadian resource management. Advancements in sonar fish-finding technology, massive factory freezer trawlers, and competitive international fishing fleets enabled catches far exceeding natural reproduction rates. Facing severe stock exhaustion, the federal government imposed an unprecedented moratorium on northern cod harvesting, instantly displacing over thirty thousand fish harvesters and plant workers. The closure devastated rural outport economies and forced widespread demographic outmigration across Atlantic Canada.

C. Alongside chronic overfishing, shifting ocean temperatures and ecosystem imbalances have severely hindered groundfish recovery. Warming waters in the Northwest Atlantic, driven by broader climate trends, have altered ocean currents and disrupted the availability of capelin, a vital forage fish that cod rely upon for growth and reproduction. Furthermore, as large predatory groundfish vanished from the food web, populations of smaller crustaceans like snow crab and northern shrimp expanded rapidly, fundamentally reorganizing marine biodiversity and making natural stock restoration far more complex.

D. Over three decades after the initial moratorium, Atlantic groundfish populations remain only a fraction of their historical abundance, prompting strict conservation and diversification strategies. Fisheries scientists now rely on continuous acoustic surveys, satellite vessel tracking, and strict seasonal catch quotas to prevent renewed overexploitation. Simultaneously, coastal economies have diversified into shellfish harvesting, marine tourism, and sustainable aquaculture, balancing cautious ecological stewardship with the ongoing survival of Atlantic maritime livelihoods.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A description of how modern fishing technology and large vessels led to severe stock depletion.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A change in marine food webs where shrimp and crab numbers grew as predator fish vanished.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "An example of how bottom-dwelling fish species supported regional coastal economies for centuries.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A combination of satellite monitoring and strict catch limits used to protect remaining stocks.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A government program offering free university tuition to retrain displaced seafood plant workers.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "What immediate impact did the 1992 federal cod moratorium have on Atlantic communities?",
      options: [
        "It forced foreign freezer trawlers to relocate to Pacific fishing grounds.",
        "It eliminated tens of thousands of jobs and triggered regional outmigration.",
        "It caused a sudden spike in global export prices for Atlantic haddock.",
        "It required inshore fleets to upgrade their vessels with sonar equipment."
      ],
      correct: 1
    },
    {
      q: "According to paragraph C, how have warming ocean waters affected Atlantic cod?",
      options: [
        "They caused cod to migrate northward into deeper Arctic waters.",
        "They increased parasitic infections among juvenile bottom-dwelling fish.",
        "They disrupted the supply of capelin, an essential food source for cod.",
        "They prevented female cod from laying eggs during winter months."
      ],
      correct: 2
    },
    {
      q: "How did the disappearance of large groundfish change the Northwest Atlantic ecosystem?",
      options: [
        "Populations of snow crab and northern shrimp increased dramatically.",
        "Local currents slowed down and lowered coastal water temperatures.",
        "Capelin populations overpopulated inshore bays and damaged habitats.",
        "Commercial fleets abandoned all shellfish harvesting for several decades."
      ],
      correct: 0
    },
    {
      q: "How have Atlantic coastal communities adapted economically since the cod collapse?",
      options: [
        "By lifting seasonal catch quotas to revive traditional offshore cod fleets.",
        "By shifting toward shellfish harvesting, aquaculture, and marine tourism.",
        "By exporting raw ocean minerals instead of commercial seafood products.",
        "By converting former fish processing plants into naval shipbuilding yards."
      ],
      correct: 1
    }
  ]
},
{
  id: "t46",
  title: "Canada's Mandatory Food Labelling Overhaul",
  body: `A. In January 2026, Canada implemented a sweeping regulatory overhaul requiring front-of-package nutrition warning symbols on prepackaged foods. Introduced by Health Canada to combat rising rates of diet-related chronic illnesses—such as heart disease, type 2 diabetes, and hypertension—the new rules mandate a standardized black-and-white magnifying glass icon on products high in saturated fat, sugars, or sodium. Designed to catch a shopper's eye within seconds, the bilingual symbol must appear prominently in the upper half of the main display panel, empowering busy consumers to make quick, informed grocery decisions without deciphering complex back-of-pack charts.

B. Whether a food product must display the warning symbol depends on strict Daily Value (DV) thresholds established by federal food inspection authorities. For most standard prepackaged items, meeting or exceeding fifteen percent of the recommended Daily Value for sodium, sugars, or saturated fat triggers the mandatory label. However, prepackaged main dishes—such as frozen dinners weighing at least two hundred grams—face a higher thirty percent threshold, whereas smaller snack items under thirty grams trigger the symbol at just ten percent. Certain nutrient-dense staples, including plain milk, fresh fruits and vegetables, and raw single-ingredient meats, remain exempt to avoid discouraging healthy eating habits.

C. Beyond guiding consumer purchasing habits, the labelling mandate has reshaped commercial food manufacturing and retail marketing strategies across the country. Rather than display an unflattering black-and-white warning badge on their branding, many major food manufacturers invested heavily in product reformulation during the multi-year transition period, gradually reducing added salt and sugar content to stay just below regulatory limits. Furthermore, strict advertising restrictions now prohibit brands from printing positive health or nutrient claims—such as "low in trans fat"—on the front of packages if the item already triggers a high-nutrient warning symbol.

D. While public health advocates praise the transparency of the new system, consumer reactions and retail impacts have sparked ongoing debate. Nutritionists note that front-of-package symbols simplify comparison shopping, particularly for families managing household budgets and dietary restrictions. Conversely, some food industry associations argue that the substantial expenses required to redesign bilingual packaging, conduct laboratory testing, and reformulate recipes have contributed to modest retail price increases. Additionally, researchers caution that warning icons alone may not guarantee healthier diets unless paired with broader nutrition education and affordable access to fresh whole foods.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A description of how the visual warning icon looks and where it appears on packaging.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A comparison of different nutrient percentage limits based on food portion sizes.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A change in company recipes aimed at avoiding mandatory front-of-package warning symbols.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "An argument that packaging redesign and testing costs have pushed grocery prices higher.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A federal fine imposed on supermarkets that fail to remove outdated food labels.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "What is the primary public health goal behind Health Canada's new labelling symbol?",
      options: [
        "To eliminate the need for detailed ingredient lists on back panels.",
        "To help shoppers quickly identify foods linked to chronic health risks.",
        "To encourage consumers to purchase imported organic grocery items.",
        "To standardize packaging sizes across different supermarket chains."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, why are plain milk and fresh vegetables exempt from the symbol?",
      options: [
        "Their packaging surfaces are too small to display bilingual icons.",
        "They naturally contain zero amounts of sodium, sugar, or fat.",
        "Authorities want to avoid discouraging people from eating nutritious staples.",
        "They are typically sold in bulk without commercial brand labels."
      ],
      correct: 2
    },
    {
      q: "How does carrying a high-nutrient warning symbol affect a product's marketing claims?",
      options: [
        "Brands must print all health claims exclusively in smaller back-panel fonts.",
        "Manufacturers are barred from displaying certain positive nutrient claims on the front.",
        "Companies are required to include QR codes linking to nutritional studies.",
        "Products cannot be advertised during children's television programming."
      ],
      correct: 1
    },
    {
      q: "What concern do researchers raise about relying solely on front-of-package labels?",
      options: [
        "Shoppers often confuse the magnifying glass icon with organic certifications.",
        "Warning icons may fail to improve diets without nutrition education and affordable produce.",
        "Black-and-white symbols blend into colorful packaging designs on store shelves.",
        "Consumers tend to ignore labels on frozen main dishes weighing over two hundred grams."
      ],
      correct: 1
    }
  ]
},
{
  id: "t47",
  title: "Canada's Volunteer Firefighter Shortage",
  body: `A. Across rural and suburban Canada, volunteer firefighters form the backbone of emergency response, accounting for roughly seventy percent of the nation’s firefighting workforce. Unlike full-time career departments in major metropolitan centers, thousands of smaller municipalities rely entirely on paid-on-call and unpaid community volunteers to extinguish structural fires, respond to highway collisions, and assist during medical emergencies. However, national fire associations warn that local halls are struggling with a severe recruitment and retention crisis. Over the past decade, the total number of active volunteer responders has declined steadily, leaving many rural districts dangerously short-staffed during daytime hours.

B. Multiple socioeconomic and regulatory factors contribute to the shrinking pool of local recruits. Modern firefighting requires far more technical certification than in previous decades, demanding hundreds of hours of unpaid evening and weekend training in hazardous materials, vehicle extrication, and emergency medical care. At the same time, shifting rural economies mean many residents commute long distances to urban centers for work, making them unavailable to respond to midday alarms. Rising living costs and demanding family schedules further discourage young adults from taking on high-stress, unpaid community duties.

C. The consequences of persistent staffing shortages extend directly to public safety and municipal budgets. When local stations cannot muster a minimum crew of four trained responders within minutes, dispatchers must summon mutual-aid trucks from neighboring towns, significantly delaying critical emergency intervention. Longer response times increase the risk of total property loss and higher residential fire insurance premiums for rural homeowners. Faced with shrinking volunteer rosters, some financially strained municipalities have been forced to hire full-time career staff, triggering substantial local property tax increases.

D. To reverse the downward trend, provincial governments and fire chiefs are testing innovative recruitment incentives and flexible service models. Several provinces have expanded federal and provincial income tax credits for volunteers who log at least two hundred hours of annual service, while some municipalities offer subsidized local recreation passes or free daycare during training nights. Additionally, progressive fire departments are restructuring roles to allow recruits to specialize solely in medical support or traffic control, lowering the initial training barrier and broadening community participation.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "An explanation of how long work commutes prevent residents from answering daytime emergencies.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A description of tax credits and childcare support offered to attract new recruits.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A comparison between urban career departments and rural volunteer fire stations.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "An example of how delayed emergency arrivals lead to higher homeowner insurance rates.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A federal law requiring rural employers to pay workers for missed hours during fire calls.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "What percentage of Canada's firefighting workforce consists of volunteer responders?",
      options: [
        "Approximately seventy percent across rural and suburban areas.",
        "Less than half of the active responders in major cities.",
        "Nearly ninety percent of all emergency medical personnel.",
        "Roughly thirty percent of paid-on-call municipal employees."
      ],
      correct: 0
    },
    {
      q: "According to paragraph B, why has training become a barrier for potential volunteers?",
      options: [
        "Recruits must pay high tuition fees for provincial certification exams.",
        "Technical standards now require hundreds of hours of unpaid personal time.",
        "Training academies are located exclusively in distant metropolitan cities.",
        "Volunteers must complete two years of full-time service before responding."
      ],
      correct: 1
    },
    {
      q: "What happens when a rural station fails to assemble enough responders quickly?",
      options: [
        "The municipality automatically closes the local fire hall permanently.",
        "Homeowners are fined for calling emergency services during daytime hours.",
        "Dispatchers must request backup trucks from neighboring communities.",
        "Full-time firefighters from major cities take over local highway patrols."
      ],
      correct: 2
    },
    {
      q: "How are some fire departments lowering the entry barrier for new members?",
      options: [
        "By eliminating all safety certifications for daytime emergency drivers.",
        "By allowing recruits to specialize in specific support duties like traffic control.",
        "By replacing volunteer responders with automated fire suppression drones.",
        "By reducing the minimum crew size required to enter burning structures."
      ],
      correct: 1
    }
  ]
},
{
  id: "t48",
  title: "Canada's Aging Water Infrastructure Crisis",
  body: `A. Beneath the streets of Canadian cities and towns lies a vast network of watermains, sewers, and treatment facilities, much of which was installed during the post-war construction boom of the 1950s and 1960s. Because buried pipes are largely out of public sight, routine maintenance and timely replacement have frequently been deferred by municipal councils facing competing budget priorities. Today, national infrastructure reports estimate that roughly one-third of Canada’s municipal water infrastructure is in fair, poor, or very poor condition, leaving communities increasingly vulnerable to sudden pipe ruptures, sinkholes, and costly emergency repairs.

B. The consequences of deteriorating underground water systems extend well beyond temporary street closures and disrupted tap water. Aging, corroded watermains frequently leak substantial volumes of treated drinking water—sometimes exceeding twenty percent of a municipality's total supply—before it ever reaches residential taps. Meanwhile, outdated combined sewer systems in older urban neighborhoods can become overwhelmed during intense rainstorms, causing untreated wastewater to overflow into local rivers and lakes. Furthermore, cities are still working to replace legacy lead service lines that pose serious long-term health risks to households.

C. Modernizing these subterranean networks presents immense financial and logistical challenges for local governments. Unlike provincial or federal authorities, municipalities collect only a small fraction of national tax revenues, yet they own and maintain the majority of public water assets. Excavating busy downtown corridors to replace century-old pipes requires tearing up roadways, rerouting transit, and disrupting local businesses for months. Consequently, municipal utility bills have climbed steadily across the country as cities introduce dedicated infrastructure levies to fund multi-billion-dollar renewal backlogs.

D. To manage limited funds more effectively, Canadian water utilities are increasingly turning to smart monitoring technologies and non-invasive repair methods. Acoustic leak-detection sensors and fiber-optic cables allow engineers to pinpoint structural weaknesses inside watermains long before a catastrophic break occurs. When repairs are needed, trenchless technologies—such as cured-in-place pipe lining—enable crews to insert a resin-coated tube inside an existing damaged pipe and harden it in place, extending the asset's lifespan by decades without excavating entire city blocks.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "An explanation of why buried pipes often receive delayed maintenance from city councils.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "An example of treated water loss and storm-driven wastewater overflows in older systems.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "A reason why municipal utility bills are rising to cover costly pipe replacements.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A description of trenchless repair techniques that reinforce pipes without digging up streets.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A federal regulation banning homeowners from installing private water filtration systems.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "When was a large portion of Canada's existing underground water network originally built?",
      options: [
        "During the post-war construction boom of the 1950s and 1960s.",
        "Immediately following the introduction of acoustic leak sensors.",
        "Throughout the early nineteenth century alongside major canals.",
        "Over the past decade using modern cured-in-place resin liners."
      ],
      correct: 0
    },
    {
      q: "According to paragraph B, what happens to older combined sewers during heavy rainfall?",
      options: [
        "They automatically divert excess rainwater into underground storage tanks.",
        "They can overflow and release untreated wastewater into local waterways.",
        "They dissolve legacy lead service lines at a much faster rate.",
        "They reduce residential tap water pressure across suburban neighborhoods."
      ],
      correct: 1
    },
    {
      q: "Why do Canadian municipalities struggle financially to replace aging water assets?",
      options: [
        "They are legally prohibited from raising local residential utility rates.",
        "They receive a small share of tax revenues despite owning most water systems.",
        "They must pay heavy environmental fines whenever a watermain breaks.",
        "They spend most of their budgets purchasing imported treatment chemicals."
      ],
      correct: 1
    },
    {
      q: "How does cured-in-place pipe lining benefit cities during infrastructure repairs?",
      options: [
        "It eliminates the need for acoustic sensors and fiber-optic monitoring.",
        "It allows crews to restore damaged pipes without excavating city streets.",
        "It completely removes lead particles from household drinking water.",
        "It lowers the overall energy required to pump water through downtown areas."
      ],
      correct: 1
    }
  ]
},
{
  id: "t49",
  title: "Canada's Paid Sick Leave Policy Debate",
  body: `A. Across Canada, paid sick leave entitlements vary widely depending on whether a worker falls under federal or provincial labour jurisdiction. Employees in federally regulated sectors—such as banking, telecommunications, and interprovincial transport—receive up to ten days of paid medical leave annually under the Canada Labour Code. Conversely, most Canadian workers are governed by provincial employment standards, creating a fragmented patchwork of coverage. While British Columbia guarantees five paid sick days per year and Prince Edward Island offers up to three paid days for long-term staff, provinces like Ontario and Alberta mandate only short-term unpaid leave, leaving millions of hourly workers without income protection during minor illnesses.

B. Public health experts and labour unions strongly advocate expanding permanent, employer-funded paid sick days nationwide. They argue that when low-wage workers lack paid leave, financial necessity forces them to report to work while contagious—a behavior known as "presenteeism." In high-contact workplaces like retail stores, restaurants, and manufacturing plants, sick employees inadvertently spread respiratory infections to coworkers and customers. Advocates further note that guaranteeing paid recovery time lowers long-term healthcare expenses by preventing minor illnesses from escalating into severe medical emergencies requiring hospital visits.

C. Conversely, small business associations and employer groups express serious concern over the financial and operational burdens of mandatory paid leave. According to a federal survey of regulated employers, many organizations struggle with unpredictable staffing shortages when workers take last-minute absences, often forcing remaining staff to shoulder heavier workloads. Business owners also point out that small enterprises operating on tight profit margins cannot easily absorb the dual cost of paying an absent employee while simultaneously hiring a temporary replacement. Some employers even report that guaranteed sick days are occasionally treated like extra vacation time rather than genuine medical protection.

D. To balance worker health with business sustainability, policymakers and economists have proposed several compromise models. Several provinces have restricted employers from demanding medical sick notes for brief absences, reducing administrative friction and easing pressure on busy family clinics. Other proposals include gradual accrual systems—where employees earn paid leave hours based on time worked—or government-subsidized rebates that reimburse small businesses for short-term sick pay. As workplace norms evolve, finding an equitable standard remains a central topic in Canadian labour policy.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A comparison between federal medical leave guarantees and varying provincial employment standards.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A reason why hourly workers without income protection often come to work while sick.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An employer concern that covering unexpected absences creates extra work for remaining staff.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "An example of a compromise where workers earn leave hours gradually over time.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A federal tax penalty charged to large corporations that fail to track annual sick leave.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why do paid sick leave rules differ significantly among Canadian workers?",
      options: [
        "Most provinces allow individual companies to opt out of federal labour laws.",
        "Coverage depends on whether an employee falls under federal or provincial rules.",
        "Hourly employees are excluded from receiving medical benefits in all provinces.",
        "Only unionized workers in banking and transport qualify for paid medical leave."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, how does paid sick leave help reduce healthcare costs?",
      options: [
        "It allows employees to visit medical specialists during regular working hours.",
        "It prevents minor health issues from worsening into serious hospital emergencies.",
        "It encourages employers to fund private health insurance for retail workers.",
        "It eliminates the spread of contagious illnesses in public transit systems."
      ],
      correct: 1
    },
    {
      q: "What financial challenge do small businesses face with mandatory paid sick leave?",
      options: [
        "They must pay higher provincial payroll taxes for every day an employee is absent.",
        "They risk paying both the sick worker and a temporary replacement simultaneously.",
        "They are required to reimburse workers for private medical clinic consultations.",
        "They face automatic fines when staffing shortages delay customer orders."
      ],
      correct: 1
    },
    {
      q: "Why have several provinces banned employers from requiring medical notes for short absences?",
      options: [
        "To prevent workers from using paid sick days as extra vacation time.",
        "To lower administrative paperwork and reduce strain on local medical clinics.",
        "To ensure small businesses qualify for government-subsidized wage rebates.",
        "To encourage employees to return to work immediately after minor illnesses."
      ],
      correct: 1
    }
  ]
},
{
  id: "t50",
  title: "Canada's Urban Wildlife Corridor Debate",
  body: `A. As Canadian cities expand outward into surrounding forests, wetlands, and grasslands, urban planners face growing pressure to preserve natural movement routes for native wildlife. Urban wildlife corridors—strips of protected green space linking fragmented parks, ravines, and river valleys—allow animals such as deer, foxes, coyotes, and migratory birds to travel safely in search of food, shelter, and mates. Without these connected pathways, wild populations become isolated inside small municipal parks, increasing genetic inbreeding and making local species far more vulnerable to sudden environmental disturbances or disease outbreaks.

B. Environmental engineers and conservation biologists point out that well-designed corridors also reduce dangerous human-wildlife collisions along busy metropolitan roadways. In cities like Calgary, Edmonton, and Ottawa, municipal projects have paired fenced greenbelts with vegetated wildlife overpasses and subterranean culverts beneath major highways. Trail camera monitoring consistently shows that animals rapidly learn to use these dedicated crossings, dramatically lowering vehicle-animal accidents while preventing motorists from suffering costly property damage and severe injuries.

C. Despite clear ecological benefits, proposals to establish or expand urban wildlife corridors frequently spark heated debates among neighborhood residents and developers. Homeowners living adjacent to proposed greenways often express anxiety about increased encounters with predators like coyotes or black bears near schoolyards and residential backyards. Simultaneously, real estate developers argue that setting aside wide, continuous strips of prime suburban land restricts housing supply, drives up construction costs, and complicates municipal efforts to address ongoing urban housing shortages.

D. To balance urban growth with biodiversity protection, several Canadian municipalities are adopting flexible, multi-use corridor designs. Rather than locking away vast tracts of untouched land, planners are integrating narrow native plant buffers along existing utility easements, railway lines, and stormwater retention ponds. Public education campaigns also teach residents how to secure household garbage and manage pets responsibly, proving that thoughtful urban design and community awareness can allow thriving cities and native wildlife to coexist safely.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A reason why isolated animal populations inside small city parks face genetic risks.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "An example of specialized highway structures that safely guide animals across busy roads.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An argument from builders that setting aside greenways worsens urban housing shortages.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A compromise using railway lines and utility routes to create narrow wildlife pathways.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A municipal bylaw imposing heavy fines on motorists who exceed speed limits near ravines.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "What happens when urban development leaves wild animals trapped in disconnected parks?",
      options: [
        "They migrate permanently into downtown commercial districts for food.",
        "They face higher rates of inbreeding and vulnerability to local diseases.",
        "They adapt quickly by nesting inside underground storm drainage pipes.",
        "They force smaller bird species out of sheltered river valley habitats."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, how do highway overpasses and culverts benefit motorists?",
      options: [
        "They lower municipal property taxes by reducing road maintenance needs.",
        "They shorten daily commute times across congested metropolitan valleys.",
        "They significantly decrease vehicle collisions and costly car damage.",
        "They eliminate the need for roadside warning signs in suburban zones."
      ],
      correct: 2
    },
    {
      q: "Why do some suburban homeowners oppose new wildlife corridors near their neighborhoods?",
      options: [
        "They worry about encountering predators like coyotes near homes and schools.",
        "They fear that dense vegetation will block sunlight from backyard gardens.",
        "They believe trail cameras invade the personal privacy of local residents.",
        "They object to paying higher utility fees to fund park maintenance crews."
      ],
      correct: 0
    },
    {
      q: "How are planners creating wildlife pathways without using large areas of new land?",
      options: [
        "By relocating all native mammals to protected provincial wilderness parks.",
        "By planting native buffers along existing utility corridors and rail lines.",
        "By prohibiting residential construction within five kilometers of rivers.",
        "By converting abandoned suburban shopping malls into enclosed forests."
      ],
      correct: 1
    }
  ]
},
{
  id: "t51",
  title: "Regulating Canada's Short-Term Rental Market",
  body: `A. Over the past decade, the rapid growth of online vacation rental platforms has transformed residential real estate across major Canadian cities and tourist destinations. Originally promoted as a convenient way for homeowners to earn extra income by renting out spare bedrooms, short-term rentals quickly evolved into commercial enterprises where investors purchase multiple apartments or houses exclusively for tourist stays. As housing affordability worsened nationwide, municipal leaders and tenant advocacy groups increasingly blamed commercial short-term listings for removing thousands of long-term rental units from local markets and driving up monthly rents for permanent residents.

B. In response to acute housing shortages, several provincial governments and municipalities introduced strict principal-residence rules. Under regulations enacted in cities like Vancouver, Toronto, and across British Columbia, hosts are permitted to list only the primary home where they actually live for the majority of the year, effectively banning investor-owned "ghost hotels." Additionally, platforms are now legally required to verify municipal business license numbers before displaying listings online and must share detailed host booking data with local tax and bylaw enforcement authorities.

C. While housing advocates welcomed the crackdown, small business owners, tourism operators, and individual property hosts raised sharp objections. Many local tourism boards in seasonal resort towns argued that sudden bans on investment rentals created severe accommodation shortages during peak summer and winter festivals, hurting restaurants, shops, and tour guides. Simultaneously, individual homeowners contended that renting out secondary suites or vacation cottages helped them afford rising mortgage interest rates and property taxes, warning that overly rigid restrictions infringe upon private property rights.

D. Early economic assessments suggest that strict short-term rental regulations have produced mixed results across different communities. In densely populated urban centers, enforcement actions successfully returned thousands of condominium units back to the long-term leasing market, slightly moderating rental price growth. However, in smaller rural municipalities lacking dedicated bylaw inspectors, unauthorized listings frequently resurface on alternative websites. Consequently, policymakers are exploring balanced frameworks, such as seasonal exemptions for resort areas and tiered licensing fees that funnel revenue directly into affordable housing construction.

E. Not mentioned in any paragraph.`,
  questions: [
    {
      q: "A shift from spare-room sharing to commercial investors buying multiple homes for tourists.",
      options: ["A", "B", "C", "D", "E"],
      correct: 0
    },
    {
      q: "A rule requiring websites to check license numbers and share host data with officials.",
      options: ["A", "B", "C", "D", "E"],
      correct: 1
    },
    {
      q: "An argument from resort towns that rental bans hurt local shops during peak seasons.",
      options: ["A", "B", "C", "D", "E"],
      correct: 2
    },
    {
      q: "A difficulty enforcing rental rules in small towns that lack dedicated bylaw staff.",
      options: ["A", "B", "C", "D", "E"],
      correct: 3
    },
    {
      q: "A federal subsidy offering low-interest loans to hotels expanding their guest room capacity.",
      options: ["A", "B", "C", "D", "E"],
      correct: 4
    },
    {
      q: "Why did municipal leaders begin restricting commercial short-term rentals?",
      options: [
        "They reduced hotel property tax revenues in downtown business districts.",
        "They removed thousands of long-term homes and pushed local rents higher.",
        "They caused severe noise complaints in rural agricultural communities.",
        "They violated federal safety standards for multi-unit apartment buildings."
      ],
      correct: 1
    },
    {
      q: "According to paragraph B, what does the principal-residence rule prohibit?",
      options: [
        "Homeowners renting out spare bedrooms while away on summer vacation.",
        "Investors operating short-term rentals in properties where they do not live.",
        "Tourists booking accommodations for longer than two consecutive weeks.",
        "Tenants subletting their apartments without written municipal approval."
      ],
      correct: 1
    },
    {
      q: "How did some individual homeowners justify renting out secondary properties?",
      options: [
        "They claimed short-term guests caused less wear and tear than long-term tenants.",
        "They used the rental income to cover rising mortgage payments and property taxes.",
        "They argued that local hotels refused to accommodate families with young children.",
        "They believed municipal business licenses were too expensive to obtain."
      ],
      correct: 1
    },
    {
      q: "How are policymakers attempting to balance housing needs with tourism economies?",
      options: [
        "By banning all online booking platforms in provinces facing housing shortages.",
        "By offering seasonal exemptions for resort towns and funding affordable housing.",
        "By requiring foreign tourists to pay higher nightly accommodation taxes.",
        "By hiring private security firms to inspect rural vacation cottages."
      ],
      correct: 1
    }
  ]
},
];

const ids = TEXTS.map(t => t.id);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);

if (duplicates.length) {
  console.error("Duplicate text IDs:", [...new Set(duplicates)]);
} else {
  console.log("All text IDs are unique. Total passages:", TEXTS.length);
}