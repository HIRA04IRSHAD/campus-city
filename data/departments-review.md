# Departments: colleges to check or fill by hand

Kept up to date with every batch of department data (last batch read 2026-12-13). It lists every college read so far that has missing data or something that looks off. Fix entries in `data/departments.json` by hand, then remove the college from this list.

Status: **missing** = nothing could be read; **gaps** = some departments have no head email; **check** = all departments have an email but something looks off.

Colleges covered so far: NIRF Engineering 2025 ranks 1 to 100 (100 colleges). With data: 98. Departments: 1158. With a head email: 697.

## 1. Indian Institute of Technology Madras (gaps)
Official site: https://www.iitm.ac.in

- No head email for 1 of 18: Data Science & Artificial Intelligence.
- Head names differ between the academic administration page and the telephone directory for several departments; check each.
- Data Science & AI head email left empty: one page says head@dsai, another dsaihead.
- One listed head (Prof. Anbarasu Manivannan, idhead) could not be tied to a department.
- Pages used: https://cc.iitm.ac.in/files/teldir-2026-08-14.pdf , https://chem.iitm.ac.in/contact-us.php , https://mme.iitm.ac.in/contact

## 2. Indian Institute of Technology Delhi (gaps)
Official site: https://home.iitd.ac.in

- No head email for 12 of 16: Applied Mechanics, Biochemical Engineering and Biotechnology, Chemical Engineering, Civil & Environmental Engineering, Computer Science and Engineering, Design, Energy Science and Engineering, Humanities and Social Sciences, Management Studies, Materials Science and Engineering, Mathematics, Textile and Fibre Engineering.
- No head names published on a central page; only 4 departments give a hod address. Electrical's hodee@ee.iitd.ac.in is labelled only "E-mail".
- Pages used: https://chemistry.iitd.ac.in/about , https://ee.iitd.ac.in/contact , https://mech.iitd.ac.in

## 4. Indian Institute of Technology Kanpur (gaps)
Official site: https://www.iitk.ac.in

- No head email for 10 of 21: Aerospace Engineering, Cognitive Science, Economic Sciences, Humanities & Social Sciences, Management Sciences, Materials Science & Engineering, Sustainable Energy Engineering, Space, Planetary and Astronomical Sciences & Engineering, Department of Intelligence System, Gangwal School of Medical Sciences & Technology.
- Heads list gives email handles with no domain; 10 departments left without email. Fill full addresses by hand.
- Pages used: https://www.iitk.ac.in/dofa/data/heads-list.pdf

## 5. Indian Institute of Technology Kharagpur (check)
Official site: https://www.iitkgp.ac.in

- Only 8 main departments read; the rest of the departments are missing. Maths head name not captured.
- Pages used: https://www.iitkgp.ac.in/department/CE , https://www.iitkgp.ac.in/department/CH , https://www.iitkgp.ac.in/department/CS

## 6. Indian Institute of Technology Roorkee (gaps)
Official site: https://www.iitr.ac.in

- No head email for 1 of 8: Earthquake Engineering.
- Only 8 departments read. CSE shows csed@iitr.ac.in under the head, the footer also has head@cs.iitr.ac.in; check which is the head's.
- Pages used: https://civil.iitr.ac.in/HeadSpeaks , https://iitr.ac.in/Departments/Applied Mathematics and Scientific Computing Department/About Us/Contact Reach Us.html , https://iitr.ac.in/Departments/Computer Science and Engineering Department/index.html

## 7. Indian Institute of Technology Hyderabad (gaps)
Official site: https://www.iith.ac.in

- No head email for 2 of 5: Computer Science and Engineering, Mathematics.
- Only 5 departments read. AI address head@ai.iith.ac.in has no name.
- Pages used: https://ai.iith.ac.in/contact/contact.html , https://bme.iith.ac.in/assets/pages/conus.html , https://cse.iith.ac.in/assets/pdf/2026- CSE - Brochure.pdf

## 8. Indian Institute of Technology Guwahati (gaps)
Official site: https://www.iitg.ac.in

- No head email for 3 of 4: Chemistry, Computer Science and Engineering, Humanities and Social Sciences.
- Only 4 departments read; most contact pages give office emails only.
- Pages used: https://iitg.ac.in/chem/page_details.php?page=62bf9d39f9bc5c8a57ce9348dc41679040a47c6f&name=Head , https://iitg.ac.in/maths/old/contact.php

## 10. Indian Institute of Technology (BHU) Varanasi (gaps)
Official site: https://www.iitbhu.ac.in

- No head email for 1 of 19: NC Jain School of Decision Science and Engineering.
- Emails come from a 19 Apr 2024 list that names earlier heads. head.met@itbhu.ac.in and head.apm@itbhu.ac.in use itbhu.ac.in, likely a typo for iitbhu.ac.in.
- Pages used: https://www.iitbhu.ac.in/contents/institute/admin/doc/list_of_cpio_faa.pdf , https://www.iitbhu.ac.in/dept

## 11. Birla Institute of Technology and Science (gaps)
Official site: https://www.bits-pilani.ac.in

- No head email for 5 of 13: Biological Sciences, Economics & Finance, Humanities and Social Sciences, Mechanical Engineering, Pharmacy.
- Mechanical: the page pairs Dr. Srikanta Routroy with dasgupta@pilani.bits-pilani.ac.in, so the email was left out. Biological Sciences, Pharmacy, Economics and HSS have no head.
- Pages used: https://id.bits-pilani.ac.in/pilani/management/Contact , https://www.bits-pilani.ac.in/pilani/chemical-engineering/ , https://www.bits-pilani.ac.in/pilani/chemistry/

## 14. SRM Institute of Science and Technology (gaps)
Official site: https://www.srmist.edu.in

- No head email for 6 of 8: Department of Computing Technologies, Department of Chemical Engineering, Department of Mechatronics Engineering, Department of Physics and Nanotechnology, Department of Biotechnology, Department of Architecture.
- Main site refused every fetch; only Mechanical and Automobile heads read. Fill the rest from the "Meet our Chairs, Deans & HoDs" page.
- Pages used: https://newsitepreview.srmist.edu.in/?p=13455 , https://newsitepreview.srmist.edu.in/?p=13458

## 16. Vellore Institute of Technology (check)
Official site: https://vit.ac.in/

- Organised into schools with Deans. School of Electrical Engineering shows dean.select@vit.ac.in but its mail link points to dean.site@vit.ac.in.
- Pages used: https://vit.ac.in/scheme , https://vit.ac.in/schools/sas , https://vit.ac.in/schools/sbst

## 17. National Institute of Technology Karnataka (check)
Official site: https://www.nitk.ac.in

- Physics email printed as head..ph@nitk.edu.in on the central page; head.ph@nitk.edu.in taken from the Physics page.
- Pages used: https://physics.nitk.ac.in/node/79 , https://www.nitk.ac.in/HoD_HoS

## 18. Jadavpur University (gaps)
Official site: https://jadavpuruniversity.in

- No head email for 6 of 7: Computer Science & Engineering, Electronics & Telecommunication Engineering, Information Technology, Chemical Engineering, Civil Engineering, Electrical Engineering.
- Most pages and the HOD email PDF refused fetches; only Mechanical has an email. CSE and ETCE give names and phone only.
- Pages used: https://jadavpuruniversity.in/academics/computer-science-engineering/ , https://jadavpuruniversity.in/academics/electronics-telecommunication-engineering/ , https://jadavpuruniversity.in/academics/mechanical-engineering/

## 19. Indian Institute of Technology Patna (check)
Official site: https://www.iitp.ac.in

- CSE: central page names Prof. Rajiv Misra, the CSE page names Dr. Raju Halder. Central page recorded.
- Pages used: https://www.iitp.ac.in/administration/leadership-and-governance/heads-of-department

## 20. Anna University (check)
Official site: https://www.annauniv.edu

- Only the 21 Guindy (CEG) departments recorded; MIT, ACT and SAP campuses left out. Chemistry head email is a gmail address.
- Pages used: https://www.annauniv.edu/hod.php

## 21. National Institute of Technology Calicut (gaps)
Official site: https://nitc.ac.in

- No head email for 5 of 15: Chemistry, Department of Education, Humanities, Arts and Social Sciences, Management Studies, Mechanical Engineering.
- Civil: heads list names Dr. K. Krishnamurthy, the department page names Dr. Praveen Nagarajan. Mechanical and Chemistry publish only office emails.
- Pages used: https://nitc.ac.in/department/architecture-and-planning , https://nitc.ac.in/department/bioscience-and-engineering , https://nitc.ac.in/department/chemical-engineering

## 22. Siksha O Anusandhan University (gaps)
Official site: https://www.soa.ac.in

- No head email for 11 of 11: Department of Computer Science & Engineering, Department of Computer Science & Information Technology, Department of Civil Engineering, Department of Electrical & Electronics Engineering, Department of Electrical Engineering, Department of Electronics and Communication Engineering, Department of Mechanical Engineering, Department of Computer Application, Department of Chemistry, Department of Mathematics, Department of Physics.
- No heads or head emails published for any ITER department.

## 23. Amrita Vishwa Vidyapeetham (gaps)
Official site: https://www.amrita.edu

- No head email for 6 of 7: Department of Electronics and Communication Engineering, Department of Civil Engineering, Department of Computer Science and Engineering, Department of Mechanical Engineering, Department of Chemical Engineering, Department of Electrical and Electronics Engineering.
- Only Aerospace has a head email. CSE head name comes from an alumni event report and may be out of date.
- Pages used: https://www.amrita.edu/department/computer-science-and-engineering-coimbatore/alumni/ , https://www.amrita.edu/department/electronics-and-communication-coimbatore/ , https://www.amrita.edu/school/engineering/coimbatore/aerospace

## 24. Jamia Millia Islamia (gaps)
Official site: https://jmi.ac.in

- No head email for 7 of 8: Department of Mechanical Engineering, Department of Electrical Engineering, Department of Applied Sciences & Humanities, Department of Electronics & Communication Engineering, Department of Computer Engineering, University Polytechnic, Department of Environmental Science.
- Only Civil has a head email; Faculty of Engineering only.
- Pages used: https://jmi.ac.in/ACADEMICS/Departments/Department-Of-Civil-Engineering/Message-Of-Head , https://jmi.ac.in/ACADEMICS/Departments/Department-Of-Electrical-Engineering/Message-Of-The-Hod , https://jmi.ac.in/ACADEMICS/Departments/Department-Of-Environmental-Science/Message-Of-Head

## 25. Indian Institute of Technology Gandhinagar (gaps)
Official site: https://iitgn.ac.in

- No head email for 6 of 15: Cognitive and Brain Sciences, Design, Earth Sciences, Humanities and Social Sciences, Maritime Engineering, Mechanical Engineering.
- Mechanical head's link leads to a different person's profile, so no email recorded.
- Pages used: https://iitgn.ac.in/about/academic-officials , https://iitgn.ac.in/faculty/bioe/fac-sharad , https://iitgn.ac.in/faculty/chemical/fac-kabeer

## 27. Indian Institute of Technology Jodhpur (gaps)
Official site: https://www.iitj.ac.in

- No head email for 10 of 10: Computer Science & Engineering, Electrical Engineering, Mechanical Engineering, Chemical Engineering, Civil and Infrastructure Engineering, Materials Engineering, Bioscience & Bioengineering, Chemistry, Mathematics, Physics.
- Current pages give only office emails; no head names or emails.

## 28. National Institute of Technology, Warangal (check)
Official site: https://www.nitw.ac.in

- Emails come from the 2024 communication book PDF with no head names; the Heads page needs a normal browser.
- Pages used: https://nitw.ac.in/api/static/files/newcommunicationbook_2024-8-3-9-33-15.pdf

## 29. Thapar Institute of Engineering and Technology (gaps)
Official site: https://www.thapar.edu

- No head email for 11 of 13: Basic & Engineering Sciences (Dera Bassi Campus), Department of Chemical Engineering, Department of Electrical & Instrumentation Engineering, Department of Electronics & Communication Engineering, Department of Biotechnology, Department of Chemistry & Biochemistry, Department of Computer Science & Engineering, Department of Energy and Environment, Department of Humanities & Social Sciences, Department of Mathematics, Department of Physics & Materials Science.
- Only Civil and Mechanical present a head email.
- Pages used: http://ced.thapar.edu , http://ched.thapar.edu/ , http://csed.thapar.edu/

## 30. Delhi Technological University (gaps)
Official site: https://www.dtu.ac.in

- No head email for 1 of 17: Mechanical & Production Engineering.
- Environmental Engineering pairs Geeta Singh with akharitash@dce.ac.in. Mechanical email hidden by Cloudflare. Some emails use the old dce.ac.in domain.
- Pages used: https://dtu.ac.in/Web/Administrations/hod.php

## 31. Chandigarh University (gaps)
Official site: https://www.cuchd.in

- No head email for 12 of 12: Computer Science & Engineering, Biotechnology Engineering, Aerospace Engineering, Automobile Engineering, Chemical Engineering, Civil Engineering, Information Technology Engineering, Electrical Engineering, Electronics & Comm. Engineering, Mechatronics Engineering, Mechanical Engineering, Food Technology Engineering.
- No head emails published; CSE and Civil faculty lists did not load.
- Pages used: https://www.cuchd.in/uie/aerospace-engg/faculty-list.php , https://www.cuchd.in/uie/ece-engg/faculty-list.php , https://www.cuchd.in/uie/mechanical-engg/faculty-list.php

## 32. Indian Institute of Technology Ropar (gaps)
Official site: https://www.iitrpr.ac.in

- No head email for 8 of 12: Biomedical Engineering, Chemistry, Computer Science & Engineering, Electrical Engineering, Humanities & Social Sciences, Mathematics, Physics, Artificial Intelligence & Data Engineering.
- Most pages are JavaScript-only; heads found for 4 departments only.
- Pages used: https://mech.iitrpr.ac.in/about-us/contact , https://mme.iitrpr.ac.in/contact , https://www.iitrpr.ac.in/chemical/People/faculty/vishwajeet.php

## 33. Kalasalingam Academy of Research and Education (gaps)
Official site: https://kalasalingam.ac.in

- No head email for 17 of 17: Computer Science and Engineering, Information Technology, Computer Applications and Computer Science & Information Technology, Mechanical Engineering, Aeronautical Engineering, Automobile Engineering, Civil Engineering, Biotechnology, Biomedical Engineering, Chemical Engineering, Electrical and Electronics Engineering, Electronics and Instrumentation Engineering, Agriculture Engineering, Architecture, Chemistry, Mathematics, Physics.
- Head names only in a 2022 Academic Council PDF, so they were left out. No head emails published.
- Pages used: https://kalasalingam.ac.in/wp-content/uploads/2022/10/Academic-Council.pdf

## 34. Aligarh Muslim University (gaps)
Official site: https://www.amu.ac.in

- No head email for 19 of 20: Applied Mathematics, Applied Physics, Architecture, Civil Engineering, Chemical Engineering, Computer Engineering, Electrical Engineering, Electronics Engineering, Mechanical Engineering, Petroleum Studies, Chemistry, Computer Science, Geography, Geology, Mathematics, Physics, Statistics & Operations Research, Interdisciplinary Department of Remote Sensing and GIS Application, Industrial Chemistry.
- Chairpersons named without emails; department contact pages carry the email but all except Applied Chemistry refused fetches. Applied Chemistry email is a gmail address.
- Pages used: https://amu.ac.in/department/applied-chemistry/contact-us , https://amu.ac.in/offices/administration-teaching/chairman-of-the-departments

## 35. Koneru Lakshmaiah Education Foundation (gaps)
Official site: https://www.kluniversity.in

- No head email for 7 of 9: Department of Electronics and Communication Engineering, Department of Civil Engineering, Computer Science and Engineering (Honors), Department of Electrical and Electronics Engineering, Department of Mechanical Engineering, Department of Electronics and Computer Science, Department of Computer Science and Information Technology.
- Most HOD pages give no email. Computer Science and Applications: HOD page names Dr. G. Krishna Mohan, contact page names Dr. K. Bhagavan (recorded).
- Pages used: https://kluniversity.in/ce/hod.aspx , https://www.kluniversity.in/csa/contact.html , https://www.kluniversity.in/cse1/hodcseh.aspx

## 36. Kalinga Institute of Industrial Technology (gaps)
Official site: https://kiit.ac.in

- No head email for 10 of 10: School of Applied Sciences, School of Civil Engineering, School of Computer Science and Engineering, School of Electronics Engineering, School of Electrical Engineering, School of Mechanical Engineering, School of Chemical Engineering, School of Biotechnology, School of Architecture & Planning, School of Computer Applications.
- Schools with Deans; all emails hidden by Cloudflare. Mechanical: administration page names Dr. P. Chandrasekhar, school page names B. Surekha.
- Pages used: https://kiit.ac.in/about/administration/ , https://kiit.ac.in/schools/computer-engineering/

## 37. Amity University, Noida (gaps)
Official site: https://www.amity.edu

- No head email for 7 of 8: Civil Engineering, IT, Computer Science & Engineering (CSE), ECE and E&T, EEE, ME, Department of Automobile Engineering (Amity Institute of Technology).
- Head names with no emails; only the Aerospace institute head has an email.
- Pages used: https://amity.edu/aset/departments-Faculty.aspx , https://amity.edu/noida/ait/hod_ame_message.asp , https://www.amity.edu/noida/aiae/contact.aspx

## 38. International Institute of Information Technology, Hyderabad (gaps)
Official site: https://www.iiit.ac.in

- No head email for 17 of 19: Kohli Center on Intelligent Systems (KCIS), Signal Processing and Communication Research Center (SPCRC), Data Sciences and Analytics Center (DSAC), Robotics Research Center (RRC), Center for Security, Theory and Algorithmic Research (CSTAR), Center for Visual Information Technology (CVIT), Center for VLSI and Embedded System Technologies (CVEST), Computer Systems Group (CSG), Machine Learning Lab (MLL), Centre for Quantum Science and Technology (CQST), Centre for Computational Social Science (C2S2), Cognitive Science Lab (CSL), Center for Computational Natural Sciences and Bioinformatics (CCNSB), Earthquake Engineering Research Center (EERC), Human Sciences Research Centre (HSRC), Lab for Spatial Informatics (LSI), Biomedical Research Center (BMRC).
- No departments, only research centres; heads found for LTRC and SERC only.
- Pages used: https://irel.iiit.ac.in/faculty.html , https://serc.iiit.ac.in/people/

## 40. SASTRA University (check)
Official site: https://sastra.edu

- Schools with Deans; Dean emails given without names.
- Pages used: https://sastra.edu/contact.html

## 41. Institute of Chemical Technology (missing)
Official site: https://www.ictmumbai.edu.in/

- Nothing could be read: fetch_refused.
- Site refused every fetch and showed a "verify you are human" check in the browser. Needs a full manual lookup.
- Open ictmumbai.edu.in in a normal browser and record the department list and each HOD's name and email.

## 43. UPES (gaps)
Official site: https://www.upes.ac.in/

- No head email for 3 of 3: Department of Mechanical and Aerospace Engineering, Department of Electrical Engineering, Department of Energy Engineering.
- Department pages name no heads and give no head emails.

## 44. Visvesvaraya National Institute of Technology, Nagpur (gaps)
Official site: https://vnit.ac.in/

- No head email for 13 of 14: Computer Science and Engineering, Electronics and Communication Engineering, Civil Engineering, Architecture & Planning, Chemistry, Chemical Engineering, Physics, Humanities, Electrical Engineering, Metallurgical & Materials Engineering, Mining Engineering, Mechanical Engineering, Mathematics.
- No HOD list; current heads confirmed for CSE, ECE and Applied Mechanics only, and only Applied Mechanics has an email. Civil page did not load.
- Pages used: https://vnit.ac.in/engineering/apm/faculty/ , https://vnit.ac.in/engineering/cse/faculty/ , https://vnit.ac.in/engineering/ece/faculty/

## 45. Saveetha Institute of Medical and Technical Sciences (gaps)
Official site: https://simatsengineering.com/

- No head email for 4 of 4: Computer Science and Engineering, Electronics and Communication Engineering, Biomedical Engineering, Information Technology.
- Saveetha School of Engineering pages name no heads.

## 46. Symbiosis International (gaps)
Official site: https://www.sitpune.edu.in/

- No head email for 5 of 6: Computer Science and Engineering, Mechanical Engineering, Civil Engineering, Artificial Intelligence and Machine Learning, Robotics and Automation.
- Symbiosis Institute of Technology only. E&TC names two heads (Dr. Pritesh Shah, Dr. Suman Lata Tripathi); CSE and AI&ML name conflicting heads, left empty.
- Pages used: https://www.sitpune.edu.in/btech-civil-engineering , https://www.sitpune.edu.in/btech-electronic-telecommunications , https://www.sitpune.edu.in/btech-mechanical-engineering

## 47. Sri Sivasubramaniya Nadar College of Engineering (gaps)
Official site: https://www.ssn.edu.in/

- No head email for 8 of 8: Computer Science and Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Information Technology, Mechanical Engineering, Chemical Engineering, Biomedical Engineering, Civil Engineering.
- Head names read but all emails hidden by Cloudflare. Civil contact link shows the EEE page, so Civil has no head.
- Pages used: https://www.ssn.edu.in/bio-medical-engineering/contact/ , https://www.ssn.edu.in/chemical-engineering-department/contact/ , https://www.ssn.edu.in/computer-science-and-engineering-department/contact/

## 48. Lovely Professional University (gaps)
Official site: https://www.lpu.in/

- No head email for 6 of 6: School of Computer Science and Engineering, School of Electronics & Electrical Engineering, School of Mechanical Engineering, School of Civil Engineering, School of Bioengineering & Biosciences, School of Chemical Engineering & Physical Sciences.
- Pages used: https://www.lpu.in/schools/bioengineering-and-biosciences/ , https://www.lpu.in/schools/civil-engineering/ , https://www.lpu.in/schools/computer-science-engineering

## 50. National Institute of Technology, Silchar (check)
Official site: https://www.nits.ac.in/

- EIE gives a personal address rather than a hod address.
- Pages used: https://www.nits.ac.in/Administration/hods

## 51. Birla Institute of Technology, Mesra (check)
Official site: https://www.bitmesra.ac.in

- HOD directory is undated; check current heads on each department page (CSE already differs).
- Architecture; Bioengineering and Biotechnology; Chemical Engineering; Chemistry; Civil & Environmental Engineering; Electronics and Communication Engg.; Electrical and Electronics Engg.; Humanities & Social Sciences; Management; Mathematics; Mechanical Engineering; Pharmaceutical Science & Technology; Physics; Production Engineering; Remote Sensing; Space Engineering and Rocketry: Source is an undated IP phone directory PDF, so the named head may be out of date.
- Computer Science & Engineering: Undated directory names Abhijit Mustafi, but the department page https://bitmesra.ac.in/edudepartment/4/107 names Dr. Soumya Ray as In-charge (soumyaray@bitmesra.ac.in).
- Quantitative Economics and Data Science: Address reads hoc.eds@ not hod.eds@ in the undated directory; may be a typo or a head-of-centre address.
- Pages used: https://bitmesra.ac.in/UploadedDocuments/pratyush_869/files/IP%20Phone%20Institute%20Directory.pdf

## 52. Graphic Era (Deemed to be) University (gaps)
Official site: https://geu.ac.in

- No head email for 18 of 18: Computer Science and Engineering, Electrical Engineering, Mechanical Engineering, Civil Engineering, Electronics and Communication Engineering, Aerospace Engineering, Biotechnology, Petroleum Engineering and Earth Sciences, Chemistry, Physics, Mathematics, Computer Application, Environmental, Food Science and Technology, Humanities and Social Science, Biosciences, Microbiology, Management.
- No HOD emails published; names only for 8 engineering departments, science/other departments not read.
- Computer Science and Engineering; Electrical Engineering; Mechanical Engineering; Civil Engineering; Electronics and Communication Engineering; Aerospace Engineering; Biotechnology; Petroleum Engineering and Earth Sciences: Page names the head but gives only general enquiry@/admissions@ addresses.
- Chemistry; Physics; Mathematics; Computer Application; Environmental; Food Science and Technology; Humanities and Social Science; Biosciences; Microbiology; Management: Department page not read (fetch limit).
- Pages used: https://geu.ac.in/computer-science-and-engineering/faculty/ , https://geu.ac.in/department/aerospace-engineering , https://geu.ac.in/department/biotechnology

## 53. National Institute of Technology, Patna (gaps)
Official site: https://www.nitp.ac.in

- No head email for 11 of 11: Civil Engineering Dept., Mechatronics and Automation Engineering Dept., Computer Science and Engineering Dept., Mechanical Engineering Dept., Humanities & Social Sciences Dept., Electronics and Communication Engineering, Mathematics and Computing Technology Dept., Architecture and Planning Dept., Applied Physics and Material Engineering Dept., Chemical Science and Technology Dept., Electrical Engineering Dept..
- Find each HOD's email in the NIT Patna faculty directory (Faculty & Staff menu) or on the department pages.
- Humanities & Social Sciences Dept.: The browser render showed 'Dr. Deepak Kumar Down', apparently from the site's own translation layer. The raw page text (WebFetch) reads 'Behera'.
- Pages used: https://www.nitp.ac.in/Administration/HOD

## 54. Indian Institute of Engineering Science and Technology, Shibpur (check)
Official site: https://www.iiests.ac.in

- Heads come from a page last updated in 2019; the hod@ role addresses are likely still valid but names need checking on the current site.
- Aerospace Engineering and Applied Mechanics; Chemistry; Civil Engineering; Computer Science and Technology; Electrical Engineering; Electronics and Telecommunication Engineering; Humanities and Social Sciences; Human Resource Management; Information Technology; Mechanical Engineering; Metallurgy and Materials Engineering; Mining Engineering; School of Disaster Mitigation Engineering; School of Mechatronics and Robotics; School of VLSI Technology; Purabi Das School of Information Technology; School of Management Sciences; Dr M.N. Dastur School of Materials Science and Engineering; School of Ecology, Environment, and Human Settlement Management; School of Community Science and Technology: Source is the old website's page last updated 4 June 2019; head may have changed.
- Architecture, Town, and Regional Planning: Displayed address differs from the mailto link behind it on the page; dated 2019.
- Earth Sciences: Page also lists hod@geology.iiests.ac.in for this unit; dated 2019.
- Mathematics: Head is shown as the Director; dated 2019.
- Physics: Page also lists amit_kundu@physics.becs.ac.in (old BESU domain); dated 2019.
- School of Safety and Occupational Health: Personal yahoo.co.in address, not the college domain; dated 2019.
- Pages used: https://oldwww.iiests.ac.in/index.php/institute/administration/heads-of-academic-units

## 55. Dr. B. R. Ambedkar National Institute of Technology Jalandhar (check)
Official site: https://www.nitj.ac.in

- Mechanical Engineering; Bio Technology; Textile Technology; Humanities and Management: The page lists two addresses (a generic HOD mailbox and a personal one), both kept as published.
- Pages used: https://departments.nitj.ac.in/dept/bt/messageofHOD , https://departments.nitj.ac.in/dept/ce/messageofHOD , https://departments.nitj.ac.in/dept/ch/messageofHOD

## 56. Indian Institute of Technology Jammu (gaps)
Official site: https://iitjammu.ac.in

- No head email for 11 of 12: Biosciences and Bioengineering, Chemical Engineering, Chemistry, Civil Engineering, Electrical Engineering, Humanities and Social Sciences, Interdisciplinary Program, Materials and Metallurgical Engineering, Mathematics, Mechanical Engineering, Physics.
- Read the HoD name on each https://iitjammu.ac.in/department/<code> page and the email on its /contact page for the remaining 11 departments.
- Computer Science and Engineering: The name is from the department home page ('HoD, Computer Science & Engineering'). The email is from the department contact page, which does not label it as the head's personal address.
- Pages used: https://iitjammu.ac.in/department/cse/contact

## 57. Indian Institute of Technology Tirupati (check)
Official site: https://www.iittp.ac.in

- Chemical: The directory shows the user part ('hod_ch') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Chemistry: The directory shows the user part ('hod_cy') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Civil: The directory shows the user part ('hod_cee') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Computer Science: The directory shows the user part ('hod_cse') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Electrical: The directory shows the user part ('hod_ee') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- HSS: The directory shows the user part ('hod_hss') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Mathematics: The directory shows the user part ('hod_ma') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Mechanical: The directory shows the user part ('hod_me') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Physics: The directory shows the user part ('hod_ph') under a column headed 'Email Id [@iittp.ac.in]'. The full address joins the two as the page states.
- Pages used: https://iittp.ac.in/TD/index.php?dept=Q0U= , https://iittp.ac.in/TD/index.php?dept=Q0g= , https://iittp.ac.in/TD/index.php?dept=Q1M=

## 58. Manipal University Jaipur (gaps)
Official site: https://jaipur.manipal.edu

- No head email for 8 of 18: Data Science & Engineering, IOT and Intelligent Systems, Computer Applications, School of Architecture & Design, Physics, Chemistry, Mathematics & Statistics, Biosciences.
- Science, computer applications, IoT and architecture heads' own pages not read; check their emails. Design departments not included.
- Computer Science & Engineering: Email has a capitalised first letter on the page (Chaudhary.neha@...).
- Data Science & Engineering: Head's page shows no email.
- Biotechnology and Chemical Engineering: Listed as Head (In-charge).
- IOT and Intelligent Systems; Computer Applications; Physics; Chemistry; Mathematics & Statistics: Name from the leadership overview; head's own page not read, so email unknown.
- School of Architecture & Design: Listed as Head (I/C). Name from the leadership overview; head's own page not read, so email unknown.
- Biosciences: Listed as Head (I/C); same person also heads Physics. Name from the leadership overview; head's own page not read, so email unknown.
- Pages used: https://jaipur.manipal.edu/foe/foe-leadership-overview.php , https://jaipur.manipal.edu/fosta/head-aiml.php , https://jaipur.manipal.edu/fosta/head-biotechnology.php

## 59. Manipal Institute of Technology (gaps)
Official site: https://www.manipal.edu/mit.html

- No head email for 1 of 4: School of Electrical Engineering.
- No department HODs published; only school Deans. Mechanical, aero, automobile and other schools not covered; check the faculty directory by hand.
- School of Basic Sciences, Humanities & Management; School of Civil & Chemical Engineering; School of Computer Engineering: MIT Manipal is organised into schools led by Deans; this is the school Dean, not a department head.
- School of Electrical Engineering: MIT Manipal is organised into schools led by Deans; this is the school Dean, not a department head. No email shown.
- Pages used: https://www.manipal.edu/mit/department-faculty.html , https://www.manipal.edu/mit/department-faculty/department-list/electrical-engineering.html

## 60. Madan Mohan Malaviya University of Technology (gaps)
Official site: https://www.mmmut.ac.in

- No head email for 1 of 13: Pharmaceutical Science and Technology.
- Pharmaceutical Science and Technology: Department is linked in the menu but no head is listed on the Administration page.
- Pages used: https://www.mmmut.ac.in/Administration

## 61. Indian Institute of Space Science and Technology (gaps)
Official site: https://www.iist.ac.in

- No head email for 1 of 7: Physics.
- Confirm the Physics head and email by hand (likely one of the unpaired heads on the organisation page).
- Aerospace Engineering: An older people page (iist.ac.in/departments/people/45) names Deepu M. as Professor & Head; the current faculty page names S. Anup.
- Avionics: An older people page (iist.ac.in/departments/people/46) names N. Selvaganesan as head; current faculty page names Basudeb Ghosh.
- Earth & Space Sciences: An older people page (www.iist.ac.in/departments/people/48) names Samir Mandal as Associate Professor & Head.
- Physics: The Physics faculty page showed the Aerospace faculty list (S. Anup as head); the organisation page lists Dr. Jinesh K B as a head but without a department, so not paired.
- Pages used: https://iist.ac.in/department/aerospace-engineering/faculty , https://iist.ac.in/department/avionics/faculty , https://iist.ac.in/department/chemistry/faculty

## 62. Motilal Nehru National Institute of Technology, Allahabad (check)
Official site: https://www.mnnit.ac.in

- Applied Mechanics; Biotechnology; Mathematics; Physics; Chemistry; Chemical Engineering; Humanities & Social Sciences; Civil Engineering; Computer Science and Engineering; Electrical Engineering; Electronics and Communication Engineering; Mechanical Engineering; School of Management Studies: Email built from the Login ID and the page's stated format 'For Email: Login ID@mnnit.ac.in'; generic role address.
- GIS Cell: GIS Cell is a cell, not a department; listed head is a Chairperson. Email built from the Login ID and the page's stated format 'For Email: Login ID@mnnit.ac.in'; generic role address.
- Pages used: https://mnnit.ac.in/index.php/tel

## 63. Indraprastha Institute of Information Technology Delhi (check)
Official site: https://www.iiitd.ac.in

- Human-Centered Design (HCD); Electronics and Communications Engineering (ECE); Mathematics (Math); Computational Biology (CB); Social Sciences and Humanities (SSH); Computer Science and Engineering (CSE): Department name expanded from the abbreviation on the page; source copy date unknown.
- Pages used: https://www.iiitd.ac.in/people/faculty

## 64. Indian Institute of Technology Palakkad (check)
Official site: https://iitpkd.ac.in

- HoD names missing for 9 of 11 departments; check each department site's faculty or department page.
- Biological Sciences and Engineering; Chemistry; Civil Engineering; Computer Science and Engineering; Data Science; Humanities and Social Sciences; Materials and Metallurgical Engineering; Mathematics; Physics: Generic HoD role address; directory gives the local part under the column header 'Email (@iitpkd.ac.in)'; head not named there.
- Electrical Engineering; Mechanical Engineering: Generic HoD role address, also listed in the telephone directory.
- Pages used: https://ee.iitpkd.ac.in/department , https://iitpkd.ac.in/hi/node/5906 , https://iitpkd.ac.in/me

## 65. National Institute of Technology Delhi (check)
Official site: https://nitdelhi.ac.in

- Applied Sciences, Humanities and Management; Civil Engineering; Computer Science and Engineering; Electrical Engineering; Electronics and Communication Engineering; Mechanical and Aerospace Engineering: Generic HoD role address.
- Pages used: https://nitdelhi.ac.in/head-of-the-departments/

## 66. Sardar Vallabhbhai National Institute of Technology, Surat (check)
Official site: https://www.svnit.ac.in

- Department of Chemistry; Department of Maths; Department of Physics; Department of Chemical Engineering; Department of Civil Engineering; Department of Computer Science and Engineering; Department of Electrical Engineering; Department of Electronics Engineering; Department of Mechanical Engineering: Generic HoD role address.
- Department of Artificial Intelligence: Generic HoD role address. Email written obfuscated as hod[at]aid[dot]svnit[dot]ac[dot]in.
- Department of Humanities & Social Sciences: Generic HoD role address. Email written obfuscated as hod[at]dohss[dot]svnit[dot]ac[dot]in.
- Department of Management Studies: Generic HoD role address. Email written obfuscated as hod[at]doms[dot]svnit[dot]ac[dot]in.
- Pages used: https://www.svnit.ac.in/web/hod.php

## 67. PSG College of Technology (gaps)
Official site: https://psgtech.edu

- No head email for 1 of 1: Department of Textile Technology.
- Department list and HOD emails need to be gathered by hand from psgtech.edu department pages (site links not readable by fetch).
- Department of Textile Technology: Named as Professor & Head in the Governing Council members list 2025-2026; no email published there.
- Pages used: https://psgtech.edu/files/general/GCCTMemberslist2025-2026.pdf

## 67. Sathyabama University (gaps)
Official site: https://www.sathyabama.ac.in

- No head email for 16 of 19: AI,BCT,CS & IOT, ECE, EEE, AERO, MECHANICAL, CIVIL, BIOTECHNOLOGY, CHEMICAL, BIOMEDICAL, BIOINFORMATICS, MBA, MCA, PHYSICS, CHEMISTRY, MATHEMATICS, English.
- HoD emails missing for most departments; check each HoD profile page, and resolve who heads IT (Mary Posonia vs S. Revathy).
- AI&ML,AIR,DS: Generic HoD role address written as csehod_ai[at]sathyabama.ac.in.
- IT: Her profile also says 'HOD - Computer Science and Engineering'; another profile (sathyabama.ac.in/node/1830) names Dr. S. Revathy as Head of IT with ithod[at]sathyabama.ac.in.
- EEE: Email on her profile is hidden by Cloudflare email protection and could not be read.
- MECHATRONICS: Generic HoD role address written as mechatronicshod[at]sathyabama.ac.in.
- English: Email hidden by Cloudflare email protection and could not be read.
- Pages used: https://sathyabama.ac.in/node/1833 , https://www.sathyabama.ac.in/node/1828 , https://www.sathyabama.ac.in/node/1841

## 69. International Institute of Information Technology, Bangalore (gaps)
Official site: https://www.iiitb.ac.in

- No head email for 1 of 7: Centre for Applied Sciences.
- Electronics and Communication Engineering (ECE); Data Science and Artificial Intelligence (DSAI); Computer Science and Engineering (CSE); Digital Humanities and Societal Systems (DHSS): Email written obfuscated with [at]/[dot].
- Digital Public Infrastructure (DPI) Division: Email written obfuscated with [at]/[dot]. This is a division, not an academic department.
- E- Health Research Centre (EHRC): Email written obfuscated with [at]/[dot]. This is a research centre, not an academic department.
- Centre for Applied Sciences: No head listed on the administration page.
- Pages used: https://www.iiitb.ac.in/administration

## 70. Netaji Subhas University of Technology (gaps)
Official site: https://www.nsut.ac.in

- No head email for 10 of 12: Biological Sciences Engineering (Main Campus), Chemistry (Main Campus), Computer Science and Engineering (Main Campus), Electrical Engineering (Main Campus), Electronics and Communication Engineering (Main Campus), Humanities and Social Sciences (Main Campus), Management Studies (Main Campus), Mathematics (Main Campus), Mechanical Engineering (Main Campus), Physics (Main Campus).
- Open the Contact link in each remaining main-campus department's side menu (/en/department/contact/<id>) and record the head and email. East and West campus departments were not covered.
- Information Technology (Main Campus): The page shows 'sushma[dot]nagpal[at]nsut[dot]ac[dot]in' (converted here). The name is spelled 'Sushama' but the email reads 'sushma'.
- Instrumentation and Control Engineering (Main Campus): Obfuscated on the page as 'asha[dot]rani[at]nsut[dot]ac[dot]in' (converted). Designation 'Professor and Head'.
- Pages used: https://nsut.ac.in/en/department/contact/40 , https://nsut.ac.in/en/department/contact/42

## 71. Banasthali Vidyapith (missing)
Official site: https://www.banasthali.org/

- Nothing could be read: fetch_refused.
- Site was unreachable by fetch and browser; try the department contact_us pages under banasthali.org/banasthali/wcms/en/home/lower-menu/faculties/ by hand.

## 72. Indian Institute of Technology Bhilai (gaps)
Official site: https://www.iitbhilai.ac.in

- No head email for 10 of 11: Department of Bioscience and Biomedical Engineering, Department of Chemistry, Department of Physics, Department of Computer Science and Engineering, Department of Electrical Engineering, Department of Electronics and Communication Engineering, Department of Mechatronics, Department of Materials Science and Metallurgical Engineering, Department of Mathematics, Department of Mechanical Engineering.
- Head emails missing for 10 of 11 departments; heads are titled Associate Head and named only in the 2025-26 brochure.
- Department of Bioscience and Biomedical Engineering: Brochure layout makes it unclear who the Associate Head is (Dr. Rukmankesh or Dr. Praveen Kumar), so left empty.
- Department of Chemistry; Department of Physics; Department of Electrical Engineering; Department of Electronics and Communication Engineering; Department of Mechatronics; Department of Mathematics; Department of Mechanical Engineering: Brochure 2025-26 names this person as Associate Head; no email given.
- Department of Computer Science and Engineering: Brochure 2025-26 names this person as Associate Head; no email given. Department page gives only the office address dept_cse@iitbhilai.ac.in.
- Department of Materials Science and Metallurgical Engineering: Brochure 2025-26; title line split across lines, read as Associate Head of MSME; no email given.
- Department of Liberal Arts: Titled Associate Head, not Head.
- Pages used: https://polaris.iitbhilai.ac.in/public/pdfs/Brochure_25-26.pdf , https://www.iitbhilai.ac.in/index.php?pid=la_msg

## 73. National Institute of Technology, Srinagar (check)
Official site: https://nitsri.ac.in

- Department of Metallurgical & Material Engineering: Listed as Head of Department (I/c).
- Department of Training & Placement (T&P): Not an academic department, though the directory lists it with a Head of Department.
- Pages used: https://nitsri.ac.in/uploaded_files/contacts.pdf

## 74. University of Hyderabad (gaps)
Official site: https://uohyd.ac.in

- No head email for 7 of 13: School of Engineering Sciences and Technology, Centre for Advanced Studies in Electronics Science and Technology, Department of Biochemistry, Department of Biotechnology & Bioinformatics, Department of Systems & Computational Biology, Department of Animal Biology, Centre for Earth, Ocean and Atmospheric Sciences.
- Most names come from a 2023 directory and department heads lack head emails; check current Deans and Heads on each school site.
- School of Computer & Information Sciences: Dean of School (no separate HOD); name from the 2023 directory, while the school's own 2026 page gives the dean email deanscis@uohyd.ac.in but no name.
- School of Physics: Dean of School; the 2023 directory names a different Dean, Dr. K.C. James Raju.
- School of Chemistry; School of Mathematics & Statistics; School of Life Sciences: Dean of School. Source is the December 2023 telephone directory.
- School of Engineering Sciences and Technology: Dean named in the 2023 directory; deansest@uohyd.ac.in appears only on the office line and the school's contact page gives only sestoffice@uohyd.ac.in.
- Centre for Advanced Studies in Electronics Science and Technology; Department of Biotechnology & Bioinformatics; Department of Systems & Computational Biology; Department of Animal Biology; Centre for Earth, Ocean and Atmospheric Sciences: Source is the December 2023 telephone directory. No email on the Head line.
- Department of Biochemistry: Source is the December 2023 telephone directory. No email on the Head line; a personal address is in his professor entry.
- Department of Plant Sciences: Source is the December 2023 telephone directory. The email is a gmail.com address, not the university domain.
- Pages used: https://sop.uohyd.ac.in/contact.html , https://uohyd.ac.in/wp-content/uploads/2023/12/Telephone-Directory.pdf

## 75. M. S. Ramaiah Institute of Technology (gaps)
Official site: https://msrit.edu

- No head email for 6 of 18: Architecture, Computer Science & Engineering (AI & ML), Computer Science & Engineering (Cyber Security), Electronics & Telecommunication Engineering, Industrial Engineering & Management, Medical Electronics.
- Fill HODs for the six departments not opened; confirm Aerospace and ISE heads, which differ between two official pages.
- Computer Science & Engineering: Generic department address shown beside the HOD; her profile lists seemas@msrit.edu.
- Electronics & Communications Engineering: The HOD line shows ec@msrit.edu; hod_ec@msrit.edu is given for the HOD in the faculty section.
- Electrical & Electronics Engineering: The HOD line shows dept_ee@msrit.edu; hod_ee@msrit.edu is given for her in the faculty section.
- Information Science & Engineering: Generic department address; the committees page https://www.msrit.edu/gov-others.html names Dr. Anita Kanavalli as Head with hod_is@msrit.edu.
- Aerospace Engineering: Generic department address; the committees page https://www.msrit.edu/gov-others.html names Dr. Raji George as HoD with hod_aero@msrit.edu.
- Artificial Intelligence & Machine Learning: The HOD line shows aiml@msrit.edu; hod_aiml@msrit.edu is given for him in the faculty section.
- Artificial Intelligence & Data Science: Unusual prefix 'arids'; worth a quick check.
- Electronics & Instrumentation Engineering: Generic department address shown beside the HOD.
- Architecture; Computer Science & Engineering (AI & ML); Computer Science & Engineering (Cyber Security); Electronics & Telecommunication Engineering; Industrial Engineering & Management; Medical Electronics: Page not opened (fetch limit).
- Pages used: https://msrit.edu/department/chemical-engineering.html , https://msrit.edu/departments/aerospace-engineering , https://msrit.edu/departments/artificial-intelligence-data-science

## 76. Christ University (gaps)
Official site: https://christuniversity.in

- No head email for 7 of 7: AI and Data Science Engineering, Civil Engineering, Computer Science and Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Mechanical and Automobile Engineering, Sciences and Humanities (Engineering).
- HOD names and emails for all 7 Kengeri engineering departments need filling from each department page.
- AI and Data Science Engineering; Civil Engineering; Computer Science and Engineering; Electrical and Electronics Engineering; Electronics and Communication Engineering; Mechanical and Automobile Engineering; Sciences and Humanities (Engineering): Department page not opened because the fetch budget ran out.

## 77. Indian Institute of Technology Dharwad (gaps)
Official site: https://www.iitdh.ac.in

- No head email for 10 of 10: Department of Biosciences and Bioengineering, Department of Chemical Engineering, Department of Chemistry, Department of Civil Engineering, Department of Computer Science and Engineering, Department of Electrical Engineering, Department of Humanities and Social Sciences, Department of Mathematics, Department of Mechanical, Materials and Aerospace Engineering, Department of Physics.
- No HOD emails found; names come from the old site and should be checked against the current iitdh.ac.in.
- Department of Biosciences and Bioengineering; Department of Chemical Engineering; Department of Chemistry; Department of Civil Engineering; Department of Computer Science and Engineering; Department of Electrical Engineering; Department of Humanities and Social Sciences; Department of Mathematics; Department of Mechanical, Materials and Aerospace Engineering; Department of Physics: Named on the old IIT Dharwad site's administration page (may be out of date); no email given.
- Pages used: https://old.iitdh.ac.in/administration.php

## 78. Rajiv Gandhi Institute of Petroleum Technology (check)
Official site: https://www.rgipt.ac.in

- Check the Management Studies head email and whether the undated directory is current.
- Science & Humanities; Petroleum Engg. & Geoengineering; Mathematical Sciences; Chemical Engg. & Biochemical Engg.; Computer Sciences & Engineering; Electronics Engineering: From an undated institute directory PDF.
- Management Studies: Undated directory gives head_pegs@rgipt.ac.in, which is Petroleum Engg.'s address and looks like a typo; the fetch summary also mentioned head_ms@rgipt.ac.in, which was not verified.
- Pages used: https://rgipt.ac.in/pdf/Directory-RGIPT.pdf

## 79. Sant Longowal Institute of Engineering and Technology (gaps)
Official site: https://sliet.ac.in

- No head email for 1 of 12: Disabilities Studies.
- Several HOD emails are personal Gmail/Yahoo; decide whether to use the official hod...@sliet.ac.in department addresses noted in doubt.
- CHEMICAL ENGINEERING: HOD's listed email is not on sliet.ac.in; the directory also lists 'hodct@sliet.ac.in' on the department line. Directory is undated (file path Oct 2026).
- CHEMISTRY: Directory also lists 'hodchem@sliet.ac.in' on the department line as the HOD contact. Directory is undated (file path Oct 2026).
- CIVIL ENGINEERING: Same person is listed as HOD of Mechanical Engineering too. Directory also lists 'hodcivil@sliet.ac.in' on the department line as the HOD contact. Directory is undated (file path Oct 2026).
- COMPUTER SCIENCE ENGG.: Directory also lists 'hodcse@sliet.ac.in' on the department line as the HOD contact. Directory is undated (file path Oct 2026).
- ELECTRONICS AND COMM. ENGG.: HOD's listed email is not on sliet.ac.in; the directory also lists 'hodece@sliet.ac.in' on the department line. Directory is undated (file path Oct 2026).
- ELECTRICAL AND INSTRUMENTATION ENGG.: HOD's listed email is not on sliet.ac.in; the directory also lists 'hodeie@sliet.ac.in' on the department line. Directory is undated (file path Oct 2026).
- FOOD ENGINEERING & TECHNOLOGY: HOD's listed email is not on sliet.ac.in; the directory also lists 'hodft@sliet.ac.in' on the department line. Directory is undated (file path Oct 2026).
- MANAGEMENT & HUMANITIES: HOD's listed email is not on sliet.ac.in; the directory also lists 'hodmh@sliet.ac.in' on the department line. Directory is undated (file path Oct 2026).
- MATHEMATICS: HOD's listed email is not on sliet.ac.in; the directory also lists 'hodmath@sliet.ac.in' on the department line. Directory is undated (file path Oct 2026).
- MECHANICAL ENGINEERING: Same person is listed as HOD of Civil Engineering too. Directory also lists 'hodme@sliet.ac.in' on the department line as the HOD contact. Directory is undated (file path Oct 2026).
- PHYSICS: Directory also lists 'hodphy@sliet.ac.in' on the department line as the HOD contact. Directory is undated (file path Oct 2026).
- Disabilities Studies: Not listed with a HOD in the telephone directory.
- Pages used: https://administration.sliet.ac.in/files/2026/10/Telephone-Directory-oct-2026.pdf

## 80. Vignan's Foundation for Science, Technology and Research (gaps)
Official site: https://vignan.ac.in

- No head email for 19 of 19: Dept. of IT, Dept. of ECE, Department of Mechanical Engineering, Dept. of Civil Engg., Department of Electrical & Electronics Engineering, Department of Biomedical Engineering, Department of Applied Engineering, Chemical Engineering, Textile Technology, Computer Science and Engineering, Advanced Computer Science and Engineering, Computer Applications, Biotechnology, Pharmaceutical Sciences, Agricultural Engineering, Food Technology, Physics, Chemistry, Mathematics and Statistics.
- No HOD emails published; names only for 7 departments, CSE and others have no HOD page found.
- Dept. of IT: Names only; no email on the HOD page. Same person is School Dean, Computing and Informatics.
- Department of Applied Engineering: HOD message page is undated and may be old.
- Pages used: https://vignan.ac.in/aehodmsg.php , https://vignan.ac.in/bmehodmsg.php , https://vignan.ac.in/civilhodmsg.php

## 81. Maulana Azad National Institute of Technology, Bhopal (gaps)
Official site: https://www.manit.ac.in

- No head email for 9 of 17: Biological Science & Engineering, Chemistry, Mathematics, Bioinformatics, Computer Applications, Physics, Humanities and Social Sciences (HSS), Management Studies, Energy Science & Engineering.
- Fill HODs for the 9 science/other departments not fetched; confirm Electrical and Chemical heads (two names each).
- Chemical Engineering: Same page also captions a photo 'Dr. Bharatkumar K. Modhera (HOD)', so the current head is unclear.
- Computer Science & Engineering: Personal address (page also lists pateriyark@gmail.com); no HOD-specific address published.
- Electrical Engineering: Page names two heads: Dr. Sanjeev Singh ('Professor & HOD', email sschauhan@manit.ac.in) and a photo captioned 'Dr. Savita Nema (HOD)' (s_nema@yahoo.com); email prefix does not obviously match the name.
- Electronics & Communication Engineering: Faculty list also gives his personal address dheerajagrawal@manit.ac.in.
- Materials & Metallurgical Engineering: Displayed text is hodmsme[at]manit[dot]ac[dot]in but part of the link markup points to sanjay@manit.ac.in.
- Mechanical Engineering: Personal address; page also lists gmail and yahoo addresses.
- Pages used: https://www.manit.ac.in/architecture-planning , https://www.manit.ac.in/civil-engineering-department , https://www.manit.ac.in/computer-science-engineering-department-0

## 82. National Institute of Technology, Jamshedpur (gaps)
Official site: https://www.nitjsr.ac.in

- No head email for 11 of 11: Chemistry, Civil Engineering, Computer Science and Engineering, Electronics & Communication Engineering, Electrical Engineering, Humanities, Social Sciences, and Management, Mathematics, Mechanical Engineering, Metallurgical & Materials Engineering, Physics, Production and Industrial Engineering.
- No HOD emails; heads named only in the 2023-24 annual report; check the JS site by hand.
- Chemistry; Civil Engineering; Computer Science and Engineering; Electronics & Communication Engineering; Electrical Engineering; Humanities, Social Sciences, and Management; Mathematics; Mechanical Engineering; Metallurgical & Materials Engineering; Physics; Production and Industrial Engineering: Name from Annual Report 2023-24 only; may be out of date.
- Pages used: https://nitjsr.ac.in/backend/uploads/recruitments/6b1691ec-b1bb-48f9-9988-501b54633b1a-Annual%20Report%20ENG%202023-24.pdf

## 83. National Institute of Technology Meghalaya (gaps)
Official site: https://nitm.ac.in

- No head email for 8 of 9: Civil Engineering, Computer Science & Engineering, Electrical Engineering, Mechanical Engineering, Chemistry, Humanities & Social Sciences, Mathematics, Physics.
- Check each department page for current HOD and hod.xx@nitm.ac.in emails; PDF names may be dated.
- Civil Engineering: Named only in an HOD-tenure PDF (term started 01.07.2021); no email; may be out of date.
- Computer Science & Engineering: Named only in an HOD-tenure PDF (term started 08.08.2022); no email; may be out of date.
- Electrical Engineering; Chemistry; Mathematics; Physics: Named only in an HOD-tenure PDF (term started 01.07.2023); no email; may be out of date.
- Electronics & Communication Engineering: Department page names Dr. Pradeep Kumar Rathore; the older HOD PDF names Dr. Prabir Kumar Saha (from 29.07.2022).
- Mechanical Engineering: Named only in an HOD-tenure PDF (term started 01.07.2022); no email; may be out of date.
- Humanities & Social Sciences: Named only in an HOD-tenure PDF (term started 18.02.2014); no email; may be out of date.
- Pages used: https://nitm.ac.in/department/electronics-communication-engineering-2 , https://nitm.ac.in/download/1_1_6_Depts_HODs.pdf

## 84. JAIN (Deemed-to-be-University) (gaps)
Official site: https://www.jainuniversity.ac.in

- No head email for 9 of 9: Computer Science & Engineering, Information Science and Engineering, Electrical Engineering, Electronics and Communications Engineering, Mechanical Engineering, Basic Sciences (Chemistry), Aerospace Engineering, Civil Engineering, Food Technology.
- No HOD emails published; names only, and ECE and Mechanical show two heads each.
- Information Science and Engineering: Named as 'HoD - Information Science and Engineering' on the CSE faculty page.
- Electronics and Communications Engineering: Same page also names Dr Sumit Kumar as 'Professor & HOD'; two heads listed.
- Mechanical Engineering: Same page also lists Prof. Gantasala Sreenivasulu as 'Associate Professor & Head'; two heads listed.
- Basic Sciences (Chemistry): Listed as head in the Chemistry section of Basic Sciences; also Deputy Dean, Student Affairs.
- Pages used: https://set.jainuniversity.ac.in/academics/basic-sciences/faculty , https://set.jainuniversity.ac.in/academics/computer-science-engineering/faculty , https://set.jainuniversity.ac.in/academics/electrical-engineering/faculty

## 85. National Institute of Technology, Kurukshetra (gaps)
Official site: https://nitkkr.ac.in

- No head email for 3 of 13: Humanities & Social Sciences, School of Renewable Energy and Efficiency, School of VLSI Design and Embedded Systems.
- Department pages and the 2025 directory name different heads; confirm current heads, and check Maths/HSS/MBA pages.
- Civil Engineering: Directory 2025 PDF names S.M. Gupta (smgupta@nitkkr.ac.in) as head instead.
- Electrical Engineering: Directory 2025 PDF names Prof. Jyoti Ohri as head instead.
- Mechanical Engineering: Gmail address, not the college domain; Directory 2025 PDF names Prof. Hari Singh (hsinghfme@nitkkr.ac.in).
- Computer Engineering: Gmail address, not the college domain; Directory 2025 PDF names Awadhesh Kumar Singh (aksingh@nitkkr.ac.in).
- Electronics & Communication Engineering: Email prefix does not match the name as written; Directory 2025 PDF names Karan Sharma (hodece@nitkkr.ac.in).
- Computer Applications: Directory 2025 PDF names Sandeep Kumar Sood as head instead.
- Chemistry: Gmail address; Directory 2025 PDF names Minati Baral (minatibaral@nitkkr.ac.in).
- Physics: Directory 2025 PDF names Neena Jaggi (hodphysics@nitkkr.ac.in).
- Mathematics: From Directory 2025 PDF only; department page not checked.
- Humanities & Social Sciences: Directory 2025 PDF only; no email on the head entry.
- Business Administration: Generic department address from Directory 2025 PDF; not clearly the head's own.
- School of Renewable Energy and Efficiency; School of VLSI Design and Embedded Systems: Directory 2025 PDF only; no email.
- Pages used: https://nitkkr.ac.in/?p=3420 , https://nitkkr.ac.in/?p=4127 , https://nitkkr.ac.in/faculty-10/

## 86. National Institute of Technology Raipur (gaps)
Official site: https://www.nitrr.ac.in

- No head email for 2 of 19: Physics, Workshop.
- Confirm Chemistry and Physics heads (two named each); add Physics HOD email.
- Applied Geology; Mathematics: Listed under a Head of Department heading; designation shown only as Associate Professor.
- Architecture & Planning: Rediffmail address, not the college domain.
- Bio Medical Engineering: Also lists ab.mbme@gmail.com.
- Bio Technology: Also lists prati_biotech@yahoo.co.in.
- Chemistry: Same page also labels Dr. Shyama Prasad Mahapatra (spmahapatra.chy@nitrr.ac.in) as 'Professor & Head'.
- Physics: No email shown; page also labels Dr. Bijay Kumar Sahoo as 'Professor & Head'.
- Humanities & Social Sciences: Also lists sb@nitrr.ac.in.
- Electrical Engineering; Mining Engineering: Listed under a Head of Department heading; designation shown only as Professor.
- Information Technology: Also lists Spandey96@gmail.com.
- Mechanical Engineering: Also lists nvsnaidu.mech@nitrr.ac.in.
- Pages used: https://www.nitrr.ac.in/fac_rnc_new.php

## 87. Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology (gaps)
Official site: https://www.veltech.edu.in

- No head email for 18 of 18: Dept. of Aeronautical Engineering, Dept. of Civil Engineering, Dept. of Electrical & Electronics Engineering, Dept. of Information Technology, Dept. of Mechanical Engineering, Dept. of Computer Science and Engineering, Dept. of Electronics and Communication Engineering, Dept. of Mathematics, Dept. of Physics, Dept. of Chemistry, Dept. of Bio Medical Engineering, Dept. of Biotechnology, Dept. of Artificial Intelligence and Machine Learning, Dept. of Artificial Intelligence (AI) and Data Science, Dept. of Computer Science and Design, Dept. of CSE (Cyber Security), Dept. of CSE (Data Science), Dept. of CSE (Artificial Intelligence and Machine Learning).
- No HOD emails published; names only from the AICTE disclosure.
- Dept. of Aeronautical Engineering; Dept. of Civil Engineering; Dept. of Electrical & Electronics Engineering; Dept. of Information Technology; Dept. of Mechanical Engineering; Dept. of Computer Science and Engineering; Dept. of Mathematics; Dept. of Physics; Dept. of Chemistry; Dept. of Bio Medical Engineering; Dept. of Biotechnology; Dept. of Artificial Intelligence and Machine Learning; Dept. of Artificial Intelligence (AI) and Data Science; Dept. of Computer Science and Design; Dept. of CSE (Cyber Security); Dept. of CSE (Data Science); Dept. of CSE (Artificial Intelligence and Machine Learning): Head named only as an Academic Council member in the AICTE Mandatory Disclosure (uploaded March 2026); no email published.
- Dept. of Electronics and Communication Engineering: Listed as 'Professor & HoD' (ECE) under internal member nominees in the AICTE Mandatory Disclosure, March 2026; no email.
- Pages used: https://www.veltech.edu.in/wp-content/uploads/2026/03/AICTE_Mandatory_Disclosure.pdf

## 88. Andhra University College of Engineering (check)
Official site: https://www.andhrauniversity.edu.in

- Other CoE departments (e.g. marine, geo-engineering, instrument technology) were not checked within the fetch limit.
- Computer Science and Systems Engineering: Page also lists a Gmail address, hodcsse.au@gmail.com.
- Chemical Engineering: Page also shows prof.rpsree@andhrauniversity.edu.in, which looks like a different person's address.
- Metallurgical Engineering: Page also lists prof.srinivasaraok@andhrauniversity.edu.in and a Gmail address.
- Environmental Science, Engineering and Management (DESAM): Personal-style address, not a generic head address.
- Engineering Mathematics: Only email on the page; personal-style address, not clearly tied to the head by name.
- Engineering Physics: Page also lists a Gmail address.
- Pages used: https://andhrauniversity.edu.in/college/college-of-engineering/engineering-departments/chemicalengg.html , https://andhrauniversity.edu.in/college/college-of-engineering/engineering-departments/civilengg.html , https://andhrauniversity.edu.in/college/college-of-engineering/engineering-departments/ece.html

## 89. Chitkara University, Punjab (check)
Official site: https://www.chitkara.edu.in

- Only dean-level leaders with emails are published; department-level HODs for engineering are not listed.
- Department of Computer Science & Engineering: Listed with designation 'Professor and Dean – iGamma Cluster (CSE)', a dean rather than an HOD.
- Chitkara University Institute of Engineering & Technology (Mechanical Engineering): Designation is 'Dean-Mechanical Engineering', not HOD.
- Chitkara University Institute of Engineering & Technology (Electronics and Communication Engineering): Designation is 'Dean – Electronics and Communication Engineering', not HOD.
- Chitkara University Institute of Engineering & Technology (Computer Application): Designation is 'Pro-Vice Chancellor – Computer Application', not HOD.
- Pages used: https://www.chitkara.edu.in/education/mandatory-disclosures/academic-leadership-dean-hod-of-schools-departments-centres/

## 90. COEP Technological University (check)
Official site: https://www.coeptech.ac.in

- Heads come from an undated PDF uploaded January 2024; Planning head differs in a July 2025 circular, so names may be stale.
- Head of Department of Civil Engineering; Head of Department of Computer Engineering & Information Technology; Head of Department of Mathematics; Head of Department of Electrical Engineering; Head of Department of Electronics & Telecommunication Engineering; Head of Department of Manufacturing Engineering & Industrial Mangement; Head of Department of Mechanical Engineering; Head of Department of Metallurgy & Material Science; Head of Department of Physics; Head of Department of Applied Science; Head of Department of Management: Source PDF is undated (uploaded January 2024).
- Head of Department of Planning: A July 2025 circular (Departmental-Portfolio_3.7.2025-1.pdf) is signed by Dr. Balkrishna M. Dawari as Head of Department of Planning; the head may have changed. Source PDF is undated (uploaded January 2024).
- Head of Department of Instrumentation & Control Engineering: Email domain is coep.ac.in, not coeptech.ac.in like the others; may be outdated or a typo. Source PDF is undated (uploaded January 2024).
- Pages used: https://www.coeptech.ac.in/wp-content/uploads/2024/01/COEP-TECHNOLOGICAL-UNIVERSITY-OFFICERS-AND-FUNCTIONARIES-1-1-1_0-1.pdf

## 91. SR University (gaps)
Official site: https://sru.edu.in

- No head email for 6 of 6: Civil Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Mechanical Engineering, Computer Science & Artificial Intelligence, Mathematics.
- No HOD emails published on faculty pages (names only); CS&AI and Mathematics heads still to be read.
- Civil Engineering: Name only; listed as Assistant Professor (Head of the Department) with no email.
- Electronics and Communication Engineering; Electrical and Electronics Engineering; Mechanical Engineering: Name only; no email published for the head on this page.
- Computer Science & Artificial Intelligence; Mathematics: Faculty page not read (fetch budget ran out).
- Pages used: https://sru.edu.in/faculty/deptFaculties/civil , https://sru.edu.in/faculty/ece , https://sru.edu.in/faculty/eee

## 92. Defence Institute of Advanced Technology (gaps)
Official site: https://www.diat.ac.in/

- No head email for 1 of 8: Applied Mathematics.
- Confirm the generic hod_ addresses belong to the named heads and add an email for Applied Mathematics.
- Electronics Engineering: Email is the department's generic hod_ address from the page's Get In Touch block; the page does not tie it to the head by name. The faculty-2 page lists his email as brazilraj.a@diat.ac.in, which looks like a typo of the name.
- Mechanical Engineering; Metallurgical & Materials Engineering; Applied Physics: Email is the department's generic hod_ address from the page's Get In Touch block; the page does not tie it to the head by name.
- Applied Chemistry, Energy & Environment: Email is the department's generic hod_ address from the page's Get In Touch block; the page does not tie it to the head by name. The faculty-2 page gives his personal address pskulkarni@diat.ac.in.
- Applied Mathematics: No email shown for the head.
- Aerospace Engineering and Autonomous Systems: Email is the department's generic hod_ address from the page's Get In Touch block; the page does not tie it to the head by name. Address is on the aeas.diat.ac.in subdomain.
- Pages used: https://diat.ac.in/applied-chemistry-energy-and-environment/ , https://diat.ac.in/applied-mathematics/ , https://diat.ac.in/applied-physics/

## 93. Panjab University (gaps)
Official site: https://www.puchd.ac.in

- No head email for 7 of 7: Biotechnology, Computer Science and Engineering, Electronics and Communication Engineering, Electrical & Electronics Engineering, Information Technology, Mechanical Engineering, Applied Sciences.
- UIET branches publish no heads (only the Director's email); Panjab University science department chairpersons on puchd.ac.in still need to be read.
- Biotechnology; Electronics and Communication Engineering; Electrical & Electronics Engineering; Information Technology; Mechanical Engineering; Applied Sciences: Branch page not opened; UIET index names no branch heads.
- Computer Science and Engineering: UIET page names no head for this branch.

## 94. Jawaharlal Nehru Technological University, Hyderabad (check)
Official site: https://www.jntuh.ac.in

- Check the three heads whose listed emails are Gmail; IT (sit.jntuh.ac.in) and Centre for Energy Studies were not checked.
- Department of Civil Engineering: The HOD details page gives his designation only as Senior Professor.
- Department of Chemical Engineering: Official email listed is a personal Gmail address, not the college domain.
- Department of Mathematics: Email is a personal Gmail address; designation says he is on deputation at JNTUH.
- Department of Physics: Official email listed is Gmail; the page also gives an alternate college address drtsk@jntuh.ac.in.
- Department of Humanities and Social Sciences: Designation reads Professor of English & HoD.
- Pages used: https://jntuhceh.ac.in/hod_details/1/dept/1 , https://jntuhceh.ac.in/hod_details/10/dept/10 , https://jntuhceh.ac.in/hod_details/13/dept/13

## 95. C.V. Raman Global University, Odisha (check)
Official site: https://cgu-odisha.ac.in

- ECE: The same page also lists this address for Dr. Tusar Kanti Dash, Dean IQAC, ECE.
- Pages used: https://cgu-odisha.ac.in/academic-leadership/

## 98. Pandit Deendayal Energy University (gaps)
Official site: https://pdeu.ac.in

- No head email for 3 of 8: Department of Electrical Engineering, Department of Civil Engineering, Department of Computer Science and Engineering.
- Check on the current sot.pdeu.ac.in site that these heads are still current, and add emails for Electrical, Civil and CSE. Also check for other SoT departments (e.g. Petroleum, Physics, Mathematics) that may be missing.
- Information and Communication Technology; Department of Electrical Engineering; Department of Chemical Engineering; Department of Chemistry: The source is the legacy sot.pdpu.ac.in site (PDPU was renamed PDEU) and its date is unknown, so this head may be outdated.
- Department of Mechanical Engineering: The source is the legacy sot.pdpu.ac.in site (PDPU was renamed PDEU) and its date is unknown, so this head may be outdated. The email domain is spt.pdpu.ac.in, not sot.pdpu.ac.in (possible typo).
- Department of Civil Engineering: The source is the legacy sot.pdpu.ac.in site (PDPU was renamed PDEU) and its date is unknown, so this head may be outdated. The page has an empty 'Email :' label for the HOD.
- Department of Computer Science and Engineering: The source is the legacy sot.pdpu.ac.in site (PDPU was renamed PDEU) and its date is unknown, so this head may be outdated. The page also calls him 'Prof. Tajinder Pal Singh'.
- Department of Science: The source is the legacy sot.pdpu.ac.in site (PDPU was renamed PDEU) and its date is unknown, so this head may be outdated. This may be an older combined department that predates the separate Chemistry department.
- Pages used: https://pdpu.ac.in/sot/sciencedept.html , https://sot.pdpu.ac.in/Chemistry-dept.html , https://sot.pdpu.ac.in/ce-dept.html

## 100. Sri Krishna College of Engineering & Technology (gaps)
Official site: https://skcet.ac.in

- No head email for 5 of 7: Computer Science and Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Mechanical Engineering, Information Technology.
- Head emails missing for most departments (may be in images); Mechanical and CSE heads differ between department pages and the Boards of Studies PDF.
- M.E. Computer Science and Engineering: Generic-looking head address (h3.cse); B.E. CSE page names a different head.
- Computer Science and Engineering: No email shown; the 2026 Boards of Studies PDF lists Dr. S V Sudha (Dean) for CSE and Senthilnathan as Dean of IT.
- Electrical and Electronics Engineering: No email shown.
- Electronics and Communication Engineering: Name only, from the March 2026 Boards of Studies PDF; the department page names no head in text.
- Mechanical Engineering: No email shown; the 2026 Boards of Studies PDF names Dr. P. ASHOKA VARTHANAN as HoD/Mechanical.
- Information Technology: No email shown; the Boards of Studies PDF lists Dr. T. Senthilnathan as Dean - Information Technology.
- Pages used: https://skcet.ac.in/department/b-e-civil-engineering/ , https://skcet.ac.in/department/b-e-computer-science-and-engineering/ , https://skcet.ac.in/department/b-e-electrical-and-electronics-engineering/
