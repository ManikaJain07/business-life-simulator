import json
L=json.load(open('levels_raw.json',encoding='utf8'))
S="""2|Local Café Interior & Shop Counter Split
1|Corner Shop Entrance (Morning Rush)
1|Shop Counter & Noticeboard
3|Shop Backroom Desk
1|Beverage & Snack Display
1|Shopfront Looking Across Street
3|Backroom Whiteboard
1|Shop Counter with News & QR Stand
2|Bustling Café Street
7|Expanding Kitchen & Bulk Store
3|Accounts Office (Day 1 Setup)
3|Office Window Overlooking Yard
3|Accounts Desk with Wall Calendar
3|Glass Conference Room
4|Bank Credit Officer's Cabin
3|Office Corridor & Reception
3|Late-Evening Audit Desk
7|Facility Yard & IT Terminal
8|Warehouse Floor & Accounts Corner
4|Vendor Selection Boardroom
3|Finance Desk
4|Bank Relationship Desk
3|Strategy Whiteboard
7|Packaging Floor
3|Project Review Room
4|Corporate Finance Lounge
3|Capital Allocation War-Room
4|Bank & Angel Investor Meeting
4|Investor Seminar Auditorium
10|Investment Committee Room
5|Festival Market & Sweet Counter
1|Snack & Grocery Aisle
1|Shop Counter at Crossroads
7|Bakery Oven & Dispatch Bay
5|City Commercial District Panorama
1|Shop Counter with TV News
5|Wholesale Mandi & Retail Shelf
5|Street Outside Shop (Roadwork)
8|Import Receiving Dock
5|Overcast High Street & War-Room
6|Focus Group & Survey Lounge
6|Brand Strategy Wall
7|Tiffin Kitchen & Dispatch Counter
6|Product Showcase Shelves
6|Packaging & Trademark Studio
2|Café Table & Retail Display
6|Digital Growth Desk
6|Content & Search Workstation
6|Media Buying Monitor
6|Campaign Launch Command Room
2|Café B2B Pitch Meeting
9|Inside Sales Call Pod
1|Retail Store & POS Terminal
9|Growth Marketing Desk
3|Subscription Analytics Screen
9|Customer Success Desk
9|CRM Analytics Wall
2|Café Equipment & Retail Counter
9|Support Escalation Desk
9|Customer Experience War-Room
2|Café Stockroom & Supply Map
8|Purchasing Office
8|Multi-Zone Storage Room
8|Carton Warehouse Aisle
8|Receiving Bay & Stock Shelf
7|Production Planning Desk
7|Commercial Kitchen Floor
7|Cooking-to-Packing Line
7|5S Reorganised Packing Station
8|Cold-Chain Dispatch Bay
9|HR Planning Glass Room
9|Interview Pod
9|Training Corner & POS Simulator
8|Dispatch Supervisor Desk
9|People & Finance Meeting Room
9|Quiet Office Lounge
9|HR Analytics Dashboard
7|Kitchen / Open Office Split Scene
9|Expanding Multi-Floor HQ
9|Mediation Conference Room
5|Rural Farm-Gate & Urban Market Split
9|Product Prototyping Lab
9|Startup Growth Wall
8|Proposed Fulfilment Site
4|Venture Capital Pitch Lounge
9|Finance & Product Desk
1|New Retail Outlet Floor
9|Product War-Room
9|Scrum Team Stand-Up Zone
10|Expansion Strategy Room
10|Executive Analytics Suite
10|BI Command Screen
9|Data Science Desk
9|UX Experimentation Lab
9|Live Traffic Split Monitor
10|Forecasting Workstation
9|Retention & Payments Desk
10|Risk & Continuity War-Room
10|Ethics & Audit Committee Room
10|High-Rise Corporate Boardroom (Dusk)""".split("\n")
assert len(S)==100
chap=["Business Foundations","Accounting & Financial Statements","Corporate Finance & Investing","Economics & Markets","Marketing & Brand Management","Sales & Customer Growth","Operations & Supply Chain","Human Resources & Organisation","Entrepreneurship & Product Management","Analytics, Risk & Strategy"]
for l,s in zip(L,S):
    bg,lab=s.split("|"); l['bg']=int(bg); l['scene']=lab
    l['chapter']=(l['n']-1)//10+1; l['boss']=l['n']%10==0
json.dump({'chapters':chap,'levels':L},open('data.json','w',encoding='utf8'),ensure_ascii=False)
import os;print(os.path.getsize('data.json'))
