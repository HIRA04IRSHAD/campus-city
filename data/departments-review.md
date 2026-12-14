# Departments: colleges to check or fill by hand

Kept up to date with every batch of department data (last batch read 2026-12-14). It lists every college read so far that has missing data or something that looks off. Fix entries in `data/departments.json` by hand, then remove the college from this list.

Status: **missing** = nothing could be read; **gaps** = some departments have no head email; **check** = all departments have an email but something looks off.

Colleges covered so far: all 300 of NIRF Engineering 2025 (ranks 1 to 100 and the 101-150, 151-200 and 201-300 bands), the 42 other colleges in NIRF Overall 2025 ranks 1 to 100 that had no department data, and the 53 colleges in the NIRF Overall 2025 101-150 and 151-200 bands that had none (392 colleges; ICT Mumbai and Banasthali Vidyapith are in both the Engineering and the Overall lists and are listed here under their Overall rank or band). With data: 376. Departments: 6186. With a head email: 2463. Entries headed "Overall N" are NIRF Overall 2025 ranks, and "Overall 101-150" or "Overall 151-200" its bands; the rest are NIRF Engineering 2025 ranks.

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
- Two buildings for Anna University: Q165053 (Wikipedia) and nirf-U-0439 (NIRF ranks, Overall 29). The same departments are stored under both; merge the buildings by hand.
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

## Band 201-300: Aditya Institute of Technology and Management (gaps)
Official site: https://www.adityatekkali.edu.in

- No head email for 10 of 12: Computer Science & Engineering (AI & ML), Computer Science & Engineering (Data Science), Computer Science & Engineering (Cyber Security), Electronics & Communication Engineering (ECE), Information Technology (IT), Electrical & Electronics Engineering (EEE), Mechanical Engineering (MECHANICAL), Civil Engineering (CIVIL), Basic Science & Humanities (BS & H), Department of Computer Applications.
- No HOD emails published for 10 departments; names only. Confirm which of two listed BS&H HODs is current.
- Computer Science & Engineering (Data Science): The CSE (Cyber Security) pages name the same person as head; no email published.
- Computer Science & Engineering (Cyber Security): Also named head on the CSE (Data Science) page; no email published.
- Basic Science & Humanities (BS & H): Department page names no head; the BS&H faculty page lists two people as HOD: Dr.M Venkata Ratna Mani (Professor/HOD) and Dr. Ramanaiah Malla (Professor & HoD).
- Department of Computer Applications: No email published; only info@adityatekkali.edu.in.
- Pages used: https://adityatekkali.edu.in/civil.php , https://adityatekkali.edu.in/cscfaculty.php , https://adityatekkali.edu.in/csd.php

## Band 201-300: Aditya University (gaps)
Official site: https://www.adityauniversity.in

- No head email for 8 of 8: Department of Agricultural Engineering, Department of Civil Engineering, Department of Electrical and Electronics Engineering, Department of Mechanical Engineering, Department of Electronics and Communication Engineering, Department of Mining Engineering, Department of Petroleum Technology, Department of Freshman Engineering.
- No HOD emails published (names only); School of Computing/CSE departments not covered; emails on pages are Cloudflare-hidden and may need a browser.
- Department of Agricultural Engineering; Department of Civil Engineering; Department of Electrical and Electronics Engineering; Department of Mechanical Engineering; Department of Electronics and Communication Engineering: Page emails are Cloudflare-protected placeholders that decode only to the general info address; no HOD email.
- Department of Mining Engineering: Named on the School of Engineering page as "Assistant Professor & HOD(Min E & PT)"; department page not opened.
- Department of Petroleum Technology: Same person listed as HOD(Min E & PT) on the School of Engineering page; department page not opened.
- Pages used: https://www.adityauniversity.in/department/department-of-agricultural-engineering , https://www.adityauniversity.in/department/department-of-civil-engineering , https://www.adityauniversity.in/department/department-of-electrical-and-electronics-engineering

## Band 201-300: Ajeenkya D Y Patil University (gaps)
Official site: https://adypu.edu.in

- No head email for 3 of 4: Civil Engineering Department, Biomedical Engineering, M-tech AIML.
- Only one HOD email published; School of Engineering is organised by programmes, so other heads (Mechanical, Robotics, Biotechnology, AI&DS) need checking by hand.
- Department of Computer Engineering: Head role is stated in his bio ("Associate Professor and Head of the Department of Computer Engineering"); listed designation is only Associate Professor.
- Civil Engineering Department: Designation is "Program Lead (Civil Engineering Department)", not HOD.
- Pages used: https://soe.adypu.edu.in/our-faculties

## Band 101-150: Amity University Haryana, Gurgaon (check)
Official site: https://www.amity.edu/gurugram/

- Engineering branches (CSE, ECE, ME, Civil etc.) have no published HOD; directors conflict between the contact page and the leadership page.
- Amity School of Engineering and Technology (ASET) / Amity Institute of Information Technology (AIIT): Listed as Director, not HOD; the institution-leadership page names Prof. (Dr.) Paras Chawla as ASET Director instead.
- Amity School of Applied Sciences (ASAS): Listed as Director, not HOD; the institution-leadership page names Dr Atul Thakur in connection with ASAS.
- Amity School of Earth & Environmental Sciences (ASEES): The institution-leadership page names Professor (Dr) Indu Shekhar Thakur as Director of this school.
- Amity Institute of Biotechnology (AIB): Listed as Director and Dean of the Faculty of Science Engineering and Technology, not HOD.
- Pages used: https://www.amity.edu/gurugram/aset/contactus

## Band 201-300: Amity University Patna (check)
Official site: https://patna.amity.edu

- No department-level HODs published; confirm current ASET head (Shashi Bhushan vs Shashi Shekhar).
- Amity School of Engineering & Technology: Undated convocation contact page lists Dr. Shashi Bhushan as Head Of Institution, but the Academic Leadership page names Prof. (Dr.) Shashi Shekhar as Director ASET.
- Amity Institute of Information Technology: Institute head (Head Of Institution), not a department HOD; source page is undated.
- Pages used: https://amity.edu/bihar/convocation/contact.asp

## Band 151-200: Amity University Rajasthan, Jaipur (gaps)
Official site: https://www.amity.edu/jaipur/

- No head email for 8 of 8: Computer Science & Engineering, Chemical Engineering, Civil Engineering, Electrical & Electronics Engineering, Electronics & Communication Engg., Food Technology, Information Technology, Mechanical & Automation Engg..
- No HOD emails published on ASET pages; only CSE HOD name found. Check department pages in a browser.
- Computer Science & Engineering: Faculty page writes only 'HOD CSE'; no email given.
- Pages used: https://www.amity.edu/jaipur/aset/faculty

## Band 201-300: Amity University, Gwalior (gaps)
Official site: https://www.amity.edu/gwalior/

- No head email for 6 of 7: Civil Engineering, Computer Science & Engineering, Electronics & Communication Engg., Information Technology, Mechanical Engineering, Applied Sciences.
- Faculty page lists HODs (Neeraj Mishra, Ram Babu Tripathi, Anshul Gangele, Kuldeep Singh, Vikas Shrivastava, Raghavendra Sharma, Manisha Singh, Vimal Kumar Gupta) without departments or emails; pair them by hand.
- Amity School of Engineering & Technology: School director, not a department HOD; leadership page calls him "Offg. Director-ASET".
- Pages used: https://www.amity.edu/gwalior/aset/contact.aspx?mpgid=2057&pgidtrail=2057

## Band 201-300: Amity University, Jharkhand (gaps)
Official site: https://ranchi.amity.edu

- No head email for 1 of 4: CSE, Amity School of Engg. & Technology.
- Only school/institute heads published with emails; CSE HOD email and other ASET department heads missing.
- Amity School of Engineering & Technology: Listed as "Incharge" of the school, not a department HOD; page undated.
- Amity Institute of Information Technology (IT): Named HOD (IT) on both the convocation contact page and the Academic Council page.
- Amity Institute of Bio-Technology: Head of Institution; Academic Council page instead calls her HOI, Amity Institute of Applied Sciences.
- Pages used: https://amity.edu/ranchi/convocation/contact.asp , https://ranchi.amity.edu/Academic-Council.aspx

## Band 101-150: Amity University, Kolkata (gaps)
Official site: https://amity.edu/kolkata/

- No head email for 6 of 6: Amity School of Engineering and Technology, Amity Institute of Information Technology, Amity Institute of Applied Sciences, Amity Institute of Biotechnology, Amity School of Architecture & Planning and Amity School of Design, Amity Institute of Environmental Sciences & Amity Institute of Social Sciences.
- Heads of institution named only on a convocation contact page with an empty email column; no emails found.
- Amity School of Engineering and Technology; Amity Institute of Information Technology; Amity Institute of Applied Sciences; Amity Institute of Biotechnology; Amity School of Architecture & Planning and Amity School of Design; Amity Institute of Environmental Sciences & Amity Institute of Social Sciences: Titled Head Of Institution on a convocation contact page. Page has an Email Id column but it was empty in the fetched text; emails may be hidden or not filled.
- Pages used: https://amity.edu/kolkata/Convocation/contact.asp

## Band 201-300: Annamalai University (gaps)
Official site: https://annamalaiuniversity.ac.in

- No head email for 12 of 16: Chemical Engineering, Civil & Structural Engineering, Electronics & Communication Engineering, Electronics & Instrumentation Engineering, Information Technology, Manufacturing Engineering, Pharmacy, Engineering English, Engineering Mathematics, Engineering Physics, Engineering Chemistry, Diploma in Mining.
- HOD names not on department pages; emails are Gmail/Yahoo; Chemical, Civil & Structural, E&I, IT, Manufacturing and science department pages not opened (fetch budget).
- Civil Engineering: Visible text shows hod.civilengg.au@gmail.com but the mailto link points to hdceau2013@gmail.com; Gmail, not university domain.
- Computer Science & Engineering; Electrical Engineering: Gmail address, not the university domain; no head name on page.
- Electronics & Communication Engineering: Professor and Head contact block shows aueceoffice@gmail.com (mailto aueeeoffice@gmail.com), an office address, so not recorded as HOD email.
- Mechanical Engineering: Yahoo address, not the university domain; no head name on page.
- Pages used: https://annamalaiuniversity.ac.in/E02_info.php?dc=E02 , https://annamalaiuniversity.ac.in/E04_info.php?dc=E04 , https://annamalaiuniversity.ac.in/E05_info.php?dc=E05

## Band 101-150: Anurag University (gaps)
Official site: https://anurag.edu.in

- No head email for 3 of 3: Computer Science & Engineering, Civil Engineering, Electrical and Electronics Engineering.
- No HOD emails published; names only for CSE (Dean) and Civil (two conflicting names). Other departments (ECE, Mechanical etc.) not covered.
- Computer Science & Engineering: Titled Dean - Computer Science department, not HOD; no email given.
- Civil Engineering: Same page also lists Dr. B. Narender as Assoc. Professor & HOD-CE, so the current head is unclear.
- Pages used: https://nba.anurag.edu.in/?p=4233 , https://nba.anurag.edu.in/departments/civil-engineering/

## Band 201-300: Army Institute of Technology, Pune (gaps)
Official site: https://www.aitpune.com/

- No head email for 3 of 6: Mechanical Engineering, Information Technology, Applied Science & General Engineering.
- Fill Mechanical, IT and Applied Science & General Engineering HODs by hand (HOD's Desk subpages not readable on aitpune.com).
- Computer Engineering: Published as hodcomp[at]aitpune[dot]edu[dot]in; email domain aitpune.edu.in differs from website domain aitpune.com.
- Electronics and Telecommunication: Same cell also lists personal email grpatil@aitpune.edu.in; email domain differs from website domain aitpune.com.
- Automation & Robotics: Same row also lists hodmech@aitpune.edu.in, suggesting the same person heads Mechanical; the Mechanical page itself names no HOD.
- Mechanical Engineering: Mechanical page names no HOD; the Automation & Robotics page lists hodmech@aitpune.edu.in in Dr U V Awasarmol's row, but no official page names that person as Mechanical head.
- Information Technology: IT page has no faculty table and names no HOD.
- Applied Science & General Engineering: No official page for this department could be reached.
- Pages used: https://aitpune.com/Automation-Robotics-Engg.aspx , https://aitpune.com/Electronics-and-Telecommunication.aspx , https://www.aitpune.com/Computer-Engg-ME.aspx

## Band 151-200: B.M.S. College of Engineering (check)
Official site: https://bmsce.ac.in/

- Electrical and Electronics Engineering: Read from a stored copy dated 2026-10-26.
- Computer Science and Engineering: Page names five heads, one per cluster (C-A to C-E), under one shared address.
- Electronics and Instrumentation Engineering: Read from a stored copy dated 2026-10-12.
- Bio-Technology: Page shows the address with a space before the @ ('hod.bt @bmsce.ac.in'); a search result title for this page named Dr. ChandraPrasad.
- Mathematics Department: Page lists two addresses separated by a slash: hod.maths@bmsce.ac.in / hys.maths@bmsce.ac.in.
- Machine Learning (AI and ML): Read from a stored copy dated 2026-09-30.
- Pages used: https://bmsce.ac.in/home/Aerospace-Engineering-Contact-Us , https://bmsce.ac.in/home/Artificial-Intelligence-and-Data-Science-Contact-Us , https://bmsce.ac.in/home/Bio-Technology-Contact-Us

## Band 151-200: B.S. Abdur Rahman Crescent Institute of Science and Technology (gaps)
Official site: https://crescent.education/

- No head email for 1 of 7: Department of Civil Engineering.
- Other departments (chemistry, maths, aeronautical, polymer, etc.) not read; all pages were stored copies of unknown date, so confirm heads are current.
- Department of Computer Science and Engineering; Department of Information Technology; Department of Mechanical Engineering; Department of Electronics and Communication Engineering; Department of Electrical and Electronics Engineering; Department of English: Read from a stored copy with unknown date.
- Department of Civil Engineering: Contact page names only Dr. M.S. Haji Sheik Mohammed as Dean, School of Infrastructure (dean.infrastructure@crescent.education), not an HOD.
- Pages used: https://bsacist.crescent.education/university/schools/school-of-computer-information-and-mathematical-sciences/department-of-computer-science-and-engineering/faculty-info/faculty-members , https://bsacist.crescent.education/university/schools/school-of-computer-information-and-mathematical-sciences/department-of-information-technology/contact-details , https://bsacist.crescent.education/university/schools/school-of-electrical-and-communication-sciences/department-of-electricals-and-electronics-engineering/contact-details

## Band 201-300: BML Munjal University (check)
Official site: https://www.bmu.edu.in

- No departments or HODs published; only the School of Engineering Dean is listed.
- School of Engineering & Technology: School Dean, not a department HOD; the school has no departments.
- Pages used: https://www.bmu.edu.in/faculty/prof-maneek-kumar/

## Band 201-300: BMS Institute of Technology & Management (check)
Official site: https://bmsit.ac.in

- Confirm the ETE head's email; all addresses use bmsit.in rather than the site domain bmsit.ac.in.
- Department of Mechanical Engineering; Department of Computer Science & Engineering; Department of Electrical & Electronics Engineering; Department of Artificial Intelligence & Machine Learning; Department of Computer Science and Business System; Department of Humanities and Social Sciences: Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Department of Electronics & Communication Engineering: Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain). Administration page writes the name as Dr. A Shobha Rani.
- Department of Electronics & Telecommunication Engineering: Head named on the administration page only; the email comes from the ECE page, which lists Dr. Mallikarjuna Gowda C P as Associate Professor in ECE, and the ETE faculty page names no head. Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Department of Information Science & Engineering: Email found in the entry for Dr. Surekha K B on the CSE department page ("Professor & HOD, ISE"). Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Department of Civil Engineering: Dr. Rajakumara H N's bio on the same page says Professor and Head of Civil since March 2021, but Dr. Rajakumara H N is listed as Dean (Academic Affairs). Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Master of Computer Applications: Page lists Dr. Mutyala Sridevi as 'Assisstant Professor & Head MCA'; personal address. Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Master of Business Administration: Email from the entry for Dr. Ambika R on the ECE page ("Professor & Incharge HOD MBA"). Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Department of Mathematics: Administration page spells the name Dr. Chetan A.S. Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Department of Physics: Personal address. Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Department of Chemistry: Page spells the name both Ramkarishnappa and Ramakrishnappa. Email domain bmsit.in differs from website domain bmsit.ac.in (principal@bmsit.in uses the same domain).
- Pages used: https://bmsit.ac.in/dep-aiml.php , https://bmsit.ac.in/dep-chemistry.php , https://bmsit.ac.in/dep-civil.php

## Band 151-200: Bharati Vidyapeeth Deemed University College of Engineering (gaps)
Official site: https://bvuniversity.edu.in/coepune/

- No head email for 13 of 13: CHEMICAL ENGINEERING, CIVIL ENGINEERING, COMPUTER ENGINEERING, COMPUTER SCIENCE AND BUSINESS SYSTEM, COMPUTER SCIENCE AND ENGINEERING, ELECTRICAL AND COMPUTER ENGINEERING, ELECTRONICS & COMMUNICATION ENGINEERING, ELECTRONICS AND TELECOMMUNICATIONS ENGINEERING, ENERGY SYSTEMS AND MANAGEMENT, INFORMATION TECHNOLOGY, MECHANICAL ENGINEERING, NANO TECHNOLOGY, ROBOTICS AND AUTOMATION.
- No HOD emails found; fill heads from each department's hods-message page (fetch budget ran out). Email may sit behind a 'mail' link, check in a browser.
- CHEMICAL ENGINEERING: Page has a 'mail' label but no address.
- Pages used: https://bvuniversity.edu.in/coepune/department-of-chemical-engineering/hods-message , https://bvuniversity.edu.in/coepune/department.aspx?deptid=6

## Band 201-300: Birsa Institute of Technology Sindri (gaps)
Official site: https://www.bitsindri.ac.in/

- No head email for 5 of 15: Humanities, Geology, Mathematics, Physics, Chemistry.
- Heads of Humanities, Geology, Mathematics, Physics and Chemistry have no email recorded; their department pages were not opened.
- Mechanical Engineering: Head block also lists generic hod.me@bitsindri.ac.in.
- Electrical Engineering: Head block also lists generic hod.ee@bitsindri.ac.in; the admin page spells the name Dr. Md. Abdul Kalam.
- Civil Engineering: Head block also shows generic hod.civil@bitsindri.ac.in (its link text), but the link points to pksharma.civil.
- Chemical Engineering: Generic HOD address; the faculty table also lists amit.che@bitsindri.ac.in for this person.
- Mining Engineering: Generic HOD address; no personal address shown.
- Electronics and Communication Engineering: Head block also lists generic hod.ece@bitsindri.ac.in.
- Computer Science and Engineering: Head block also lists generic hod.cse@bitsindri.ac.in.
- Information Technology: Same head as CSE; IT page lists the CSE generic address hod.cse@bitsindri.ac.in alongside.
- Pages used: https://www.bitsindri.ac.in/chemical-engineering/ , https://www.bitsindri.ac.in/civil-engineering/ , https://www.bitsindri.ac.in/computer-science-engineering/

## Band 151-200: CGC College of Engineering, Landran (gaps)
Official site: https://www.cgc.edu.in/

- No head email for 4 of 4: Computer Science Engineering, Information Technology, Electronics & Communication Engineering, Mechanical Engineering.
- No HOD names or emails published on the pages read; check contact-us page in a browser.

## Band 201-300: CMR College of Engineering & Technology (gaps)
Official site: https://cmrcet.ac.in/

- No head email for 10 of 10: Civil Engineering, Electronics & Communication Engineering (ECE), EEE, CSE, CSE AIML, CSE Cybersecurity, CSE Data Science, Mechanical Engineering, Humanities & Sciences, MBA.
- No HOD emails published; names only. Heads of CSE AIML, CSE Cybersecurity, CSE Data Science and MBA pages were not opened (fetch budget).
- Pages used: https://cmrcet.ac.in/department/civil-engineering , https://cmrcet.ac.in/department/cse , https://cmrcet.ac.in/department/eee

## Band 151-200: CMR Institute of Technology (gaps)
Official site: https://www.cmrit.ac.in/

- No head email for 12 of 12: Mathematics, Chemistry, Physics, Computer Science & Engineering, Computer Science & Engineering (AI&ML), Computer Science & Engineering (DS), Artificial Intelligence and Data Science, Electronics & Communication Engineering, Information Science & Engineering, Artificial Intelligence and Machine Learning, MCA (Master of Computer Applications), MBA (Master of Business Administration).
- No HOD emails published; names only. 9 department pages not read (fetch budget).
- Information Science & Engineering: Same page also lists Dr. Jagadishwari V as Professor & HOD; unclear which is current.
- Pages used: https://www.cmrit.ac.in/departments/department-of-computer-science-engineering/ , https://www.cmrit.ac.in/departments/department-of-electronics-communications-engineering/ , https://www.cmrit.ac.in/departments/department-of-information-science-engineering/

## Band 201-300: CMR Technical Campus (missing)
Official site: https://cmrtc.ac.in/

- Nothing could be read: fetch_refused.
- Site firewall blocks automated browsing; a person must read departments and heads from cmrtc.ac.in.

## Band 151-200: CVR College of Engineering (gaps)
Official site: https://cvr.ac.in/home4/

- No head email for 11 of 11: Civil, CSE, CSE (AI&ML), CSE (CS), CSE (DS), ECE, EEE, EIE, H&S, IT, Mechanical.
- HOD emails are Cloudflare-protected on every department page; read them in a browser. Heads of CSE (AI&ML), CSE (CS) and CSE (DS) not named.
- CSE: No HOD email published; the page's only email is a general contact hidden by Cloudflare.
- CSE (AI&ML); CSE (CS); CSE (DS): Department page names no head.
- ECE; EEE; EIE; IT: HOD email on the page is hidden by Cloudflare email protection, so it could not be read.
- H&S: Named as 'Professor of Physics & HOD'; an email on the page is hidden by Cloudflare and not attributed to anyone.
- Mechanical: Name is from the Mechanical department site's Contact page; HOD email on the page is hidden by Cloudflare email protection, so it could not be read.
- Pages used: https://cvr.ac.in/home4/index.php/civil , https://cvr.ac.in/home4/index.php/cse-sp-1711394427 , https://cvr.ac.in/home4/index.php/ece-sp-34916965

## Band 201-300: Centurion University (gaps)
Official site: https://www.cutm.ac.in

- No head email for 6 of 6: Computer Science Engineering, Electronics & Communication Engineering, Mechanical Engineering, Civil Engineering, Electrical & Electronics Engineering, Mining Engineering.
- No HODs published on the engineering school page; check the faculty directories faculty.cutm.ac.in (fetch refused) and fdp.cutm.ac.in in a browser.
- Computer Science Engineering; Electronics & Communication Engineering; Mechanical Engineering; Civil Engineering; Electrical & Electronics Engineering; Mining Engineering: Listed as a programme of the School of Engineering & Technology, not a department page.

## Band 151-200: Chaitanya Bharathi Institute of Technology (gaps)
Official site: https://www.cbit.ac.in/

- No head email for 5 of 11: Information Technology, Chemical Engineering, CET (CSE IoT, CS, BCT), MCA, English.
- HOD emails missing for IT, Chemical, CET, MCA and English (no contact-us page read for them), and the Mechanical and EEE head names.
- Biotechnology: Personal-style address, not a generic HOD mailbox.
- Civil Engineering: Name is from the HOD message page and the generic hod_civil@ address from the department contact page.
- Computer Science and Engineering: Name is from the HOD message page; generic hod_cse@ address is from the page titled 'CSE Dept Contact Us' (its URL says it-dept).
- Information Technology: Named as 'Professor and I/c Head'; no HOD email published on the page.
- Electronics and Communication Engineering: Name is from the HOD message page and the generic hod_ece@ address from the department contact page.
- Mechanical Engineering: Generic hod_mech@ address; the contact page names no head and the HOD message page was not read.
- Electrical and Electronics Engineering: Generic hod_eee@ address; the contact page names no head.
- Pages used: https://www.cbit.ac.in/?p=29303 , https://www.cbit.ac.in/academic_post/chemical-engineering-hod-message/ , https://www.cbit.ac.in/academic_post/civil-engg-dept-contact-us/

## Band 201-300: Chandigarh Engineering College Jhanjeri (gaps)
Official site: https://cec.cgc.ac.in/

- No head email for 5 of 7: Computer Science & Engineering, Electronics & Communication Engineering, Apex- Emerging Technologies, Applied Science & Humanities, MBA.
- HOD emails missing for CSE, ECE, Apex, Applied Science and MBA; the department faculty list PDFs may name heads. MBA page not opened.
- Civil Engineering: The same person is listed as HOD of Mechanical Engineering on the ME page.
- Mechanical Engineering: The same person is listed as HOD of Civil Engineering on the CE page.
- Applied Science & Humanities: Named only in an event write-up as 'HOD, Applied Sci.'; the same page also names Dr. Anmol Gautum as HOD Applied Science (CCE), apparently a sister college.
- Pages used: https://cec.cgc.ac.in/applied-science-department , https://cec.cgc.ac.in/ce-department , https://cec.cgc.ac.in/cse-department

## Band 101-150: Chandigarh Engineering College-CGC, Landran, Mohali (gaps)
Official site: https://www.cgc.edu.in

- No head email for 4 of 4: Computer Science Engineering, Information Technology, Electronics & Communication Engineering, Mechanical Engineering.
- No HOD names or emails on the Landran site; fill all departments by hand.

## Band 101-150: Chennai Institute of Technology (gaps)
Official site: https://www.citchennai.edu.in/

- No head email for 7 of 13: Computer Science & Engineering, Computer Science and Engineering (Artificial Intelligence and Machine Learning), Electronics & Communication Engineering, Mechatronics Engineering, Artificial Intelligence & Data Science, Computer Science & Business Systems, Information Technology.
- HOD emails missing for CSE, CSE (AIML), AI&DS, CSBS, IT and Mechatronics (names only); ECE head not named.
- Computer Science & Engineering: Named as Associate Professor & HOD on the faculty page; no email on the faculty or department page.
- Computer Science and Engineering (Cyber Security): Personal address on the citchennai.net domain (the college's own mail domain, also used for info@), shown on the HOD's faculty card.
- Computer Science and Engineering (Artificial Intelligence and Machine Learning); Mechatronics Engineering; Information Technology: Named Professor and HOD on the faculty page; no email shown.
- Electronics & Communication Engineering: Neither the department page nor its faculty page marks a head.
- Electrical & Electronics Engineering: Email spelled shankarr while the name is written Sankar; shown on his Head of Department card.
- Electronics Engineering (VLSI Design and Technology); Biomedical Engineering: Generic HOD address on the department page.
- Mechanical Engineering: Generic HOD address on the department page; listed as Associate Professor & HOD.
- Civil Engineering: Generic HOD address; the same page also calls him Professor & Dean with dean.pd@citchennai.net.
- Artificial Intelligence & Data Science: Named Professor & HOD on the faculty page (page title says Science and Humanities Faculty); no email shown.
- Computer Science & Business Systems: Named Professor and Head on the faculty page; no email shown.
- Pages used: https://www.citchennai.edu.in/departments/ug-courses/artificial-intelligence-and-data-sciences/faculty , https://www.citchennai.edu.in/departments/ug-courses/b-e-electronics-engineering-vlsi-design-technology , https://www.citchennai.edu.in/departments/ug-courses/be-cse-artificial-intelligence-and-machine-learning/faculty

## Band 101-150: Coimbatore Institute of Technology (check)
Official site: https://www.cit.edu.in

- Civil Engineering; Computer Science & Engineering; Electrical & Electronics Engineering; Electronics & Communication Engineering; Information Technology; Artificial Intelligence and Data Science: Generic HOD address shown under Email Id on the head's faculty profile.
- Mechanical Engineering: Department page calls him Professor & Head of the Department, but his profile shows designation Professor only; generic HOD address.
- Chemical Engineering: Generic HOD address shown on the head's faculty profile.
- M.Sc. Software Systems / Data Science / Decision and Computing Sciences / AI and ML: Head of M.Sc. Software Systems per the profile; the other M.Sc. programmes may have separate heads.
- Computer Applications (MCA): Personal address; profile lists her as Professor & Head, Computer Applications and Dean, Computing.
- Mathematics; Chemistry: Listed as HOD (I/C), in charge.
- Pages used: https://cit.edu.in/faculty/dr-e-chandira-sekaran , https://cit.edu.in/faculty/dr-k-umamaheswari , https://cit.edu.in/faculty/drakunthavai

## Band 201-300: College of Engineering & Technology, Bhubaneswar (check)
Official site: https://outr.ac.in/

- School of Basic Sciences and humanities: Email uses the old cet.edu.in domain, unlike the others on outr.ac.in.
- Pages used: https://outr.ac.in/hods

## Band 101-150: College of Engineering Trivandrum (gaps)
Official site: https://www.cet.ac.in

- No head email for 9 of 13: Civil Engineering, Architecture & Planning, Computer Applications (MCA), School of Management (MBA), Physics, Mathematics, Chemistry, Physical Education, Programs for Working Professionals.
- HOD names complete; emails only for CSE, ECE, EE, ME (generic). Civil site was down; check ar/ca/mba subsites for HOD emails.
- Mechanical Engineering: Name from the central HOD page; email is a generic HOD address on the department site, which does not name the head.
- Electrical Engineering: Email is a gmail address, not the college domain; name from the central HOD page.
- Electronics and Communication Engineering: Name from the central HOD page; the department site still mentions older HoDs (Dr. Biji Jacob 2021, Dr. Ajayan K. R. 2023).
- Computer Science and Engineering: Generic HOD address in the department site header; same page names Dr. Sabitha S as Professor & Head.
- Pages used: https://cse.cet.ac.in/faculty/ , https://ece.cet.ac.in/ , https://ee.cet.ac.in/

## Band 151-200: Dayalbagh Educational Institute (gaps)
Official site: https://www.dei.ac.in/

- No head email for 4 of 4: Mechanical Engineering Department, Civil Engineering Department, Electrical Engineering Department, Department of Footwear Technology.
- Engineering department pages look outdated and hide emails with JavaScript; needs a browser and a current source (e.g. disclosure.dei.ac.in administration page).
- Mechanical Engineering Department: Email hidden by a JavaScript spam-protection notice; page is an old stored copy.
- Department of Footwear Technology: Email shown malformed as 'dkc.foe.gmail.com' and spam-protected; page looks old.
- Pages used: https://www.dei.ac.in/engineering/index.php/about-department/16-department

## Band 201-300: Dayananda Sagar College of Engineering (gaps)
Official site: https://www.dsce.edu.in

- No head email for 17 of 20: Artificial Intelligence & Machine Learning, Aeronautical Engineering, Automobile Engineering, Biotechnology, Computer Science & Business Systems, Cyber Security, Data Science, IoT & Cyber Security incl. Blockchain Technology, Computer Science & Design, Chemical Engineering, Civil Engineering, Electronics & Communication Engineering, Electronics & Instrumentation Engineering, Mechanical Engineering, Medical Electronics, Telecommunication Engineering, Robotics & Artificial Intelligence.
- Open the remaining DSCE department pages in a browser (Civil, Mechanical, Chemical, AIML, Aero, etc.) to read heads and their hod-<dept>@dayanandasagar.edu addresses; ECE shows none.
- Computer Science & Engineering: Generic HOD address on the group domain dayanandasagar.edu, not dsce.edu.in; he is also listed as Vice-Principal.
- Chemical Engineering: Read by text fetch; email hidden by JavaScript spam protection there and the page was not opened in the browser.
- Civil Engineering; Mechanical Engineering: Email hidden by the site's JavaScript spam protection.
- Electrical & Electronics Engineering: Head changed from the first pass (Dr. P.Usha); generic HOD address on the group domain dayanandasagar.edu.
- Electronics & Communication Engineering: No email shown in the HOD block or on the HOD page (https://www.dsce.edu.in/electronics-and-communication/ece-hod).
- Information Science & Engineering: Generic HOD address on dayanandasagar.edu; also Dean Academics; office addresses isedept-office@ and isstudentsupport@ are listed too.
- Pages used: https://dsce.edu.in/mechanical-engineering/mech-hod , https://www.dsce.edu.in/academics/ug/chemical-engg , https://www.dsce.edu.in/academics/ug/civil

## Band 201-300: Dhirubhai Ambani Institute of Information and Communication Technology (missing)
Official site: https://www.daiict.ac.in/

- Nothing could be read: no_department_list_found.
- Institute has no departments; decide whether programme convenors (UG: Prof. P.M. Jat, PG: Prof. Tapas Kumar Maiti, no emails) should stand in for HODs.

## Band 151-200: Dr. D. Y. Patil Institute of Technology (gaps)
Official site: https://engg.dypvp.edu.in/

- No head email for 6 of 10: Computer Engineering, Automation and Robotics Engineering, Electrical Engineering, Electronics and Computer Engineering, Information Technology, Mechanical Engineering.
- No HOD email published for Computer, Mechanical, IT, Electronics and Computer, Electrical, and Automation and Robotics; names only.
- Computer Engineering: No HOD email published; the page shows only the general info.engg@dypvp.edu.in address. The photo's alt text names Dr. Chaya R. Jadhav instead.
- Artificial Intelligence and Data Science: Address uses '.engg' where the other HOD addresses use '.dit', but it is as published.
- Automation and Robotics Engineering; Electrical Engineering; Information Technology; Mechanical Engineering: No HOD email published; the page shows only the general info.engg@dypvp.edu.in address.
- Civil Engineering: Read from a stored copy dated 2026-10-21.
- Electronics and Computer Engineering: Named as Head of Department (I/C); No HOD email published; the page shows only the general info.engg@dypvp.edu.in address.
- Pages used: https://engg.dypvp.edu.in/AI-DS-Message-from-HoD-Desk.aspx , https://engg.dypvp.edu.in/Civil-HoD-messege.aspx , https://engg.dypvp.edu.in/Comp-Engg-HOD.aspx

## Band 151-200: Dr. M. G. R. Educational and Research Institute (gaps)
Official site: https://drmgrdu.ac.in/

- No head email for 14 of 14: Chemical Engineering, Civil Engineering, Artificial Intelligence, Data Science, Cyber Security, Electronics and Communication Engineering (ECE), Biomedical Engineering (BME), Mechanical Engineering, Biotechnology (BT), Computer Science and Engineering, Electrical and Electronics Engineering (EEE), Maths, Chemistry, Physics.
- No HOD emails published on the Academic Heads page; names only. Department home pages may give emails.
- Pages used: https://drmgrdu.ac.in/administration/academic-heads/

## Band 201-300: E.G.S. Pillay Engineering College (gaps)
Official site: https://www.egspec.org/

- No head email for 14 of 14: Mechanical Engineering, Artificial Intelligence and Data Science, Civil Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Computer Science and Engineering, Information Technology, Biomedical Engineering, Computer Science and Business Systems, Cyber Security, Artificial Intelligence and Machine Learning, Master of Computer Applications, Master of Business Administration, Science & Humanities.
- Open each department's 'HoD's Desk' page and the faculty PDF in a browser; emails are Cloudflare-hidden.
- Mechanical Engineering: No head named on the page; department contact email Cloudflare-hidden.
- Electronics and Communication Engineering: Page lists Dr. M. Malathi under 'Department Contact' but not as head; contact email Cloudflare-hidden; the HoD's Desk page was not opened.
- Computer Science and Engineering: Page lists Dr. K. Balasubramanian under 'Department Contact' but does not call him head; contact email Cloudflare-hidden; the HoD's Desk page was not opened.

## Band 101-150: Easwari Engineering College (gaps)
Official site: https://srmeaswari.ac.in/

- No head email for 17 of 17: Automobile Engineering, Bio-medical Engineering, Civil Engineering, Computer Science and Engineering, Computer Science and Engineering (Artificial Intelligence and Machine Learning), Computer Science and Engineering (Cyber Security), Computer Science and Design, Electrical and Electronics Engineering, Electronics and Communication Engineering, Mechanical Engineering, Robotics and Automation, Artificial Intelligence and Data Science, Bio Technology, Computer Science and Business System, Information Technology, Master of Business Administration, Master of Computer Application.
- Site refuses WebFetch; open department pages and the 2026-27 faculty list PDF in a normal browser for HOD names/emails.

## Band 201-300: G H Raisoni College of Engineering, Nagpur (gaps)
Official site: http://www.ghrce.raisoni.net/

- No head email for 10 of 10: B.Tech in First Year Engineering, Artificial Intelligence, B.Tech in Computer Science & Engg., Information Technology, Civil Engineering, Electronics & Telecommunication, Electronics Engineering, Electrical Engineerings, Mechanical Engineering, Data Science, IoT & Cyber Security (DIC).
- Open each /program/<slug> page on ghrce.raisoni.net to find the HOD name and email.
- B.Tech in First Year Engineering; Artificial Intelligence; B.Tech in Computer Science & Engg.; Information Technology; Civil Engineering; Electronics & Telecommunication; Electronics Engineering; Electrical Engineerings; Mechanical Engineering; Data Science, IoT & Cyber Security (DIC): Listed as a UG programme on the home page; heads not read.

## Band 201-300: G. Narayanamma Institute of Technology and Science (gaps)
Official site: https://gnits.ac.in/

- No head email for 9 of 9: Information Technology, Computer Science & Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Electronics and Telematics Engineering, Computer Science (AI & ML) / CSD, Computer Science & Engineering (Data Science), Mechanical, Basic Science.
- HOD profile pages publish no email; other HOD profiles and CSM/CSD, CSE(DS), Mechanical, Basic Science heads still unchecked.
- Information Technology; Electronics and Communication Engineering; Electrical and Electronics Engineering: HOD email is hidden by Cloudflare email protection on the page, so it could not be read.
- Computer Science & Engineering: Profile says Professor - Dean R&D and Head of the Department (Additional Charge), CSE; no email on the profile page.
- Electronics and Telematics Engineering: Page calls him 'Professor and Head-ETM'; HOD email is hidden by Cloudflare email protection on the page, so it could not be read.
- Computer Science (AI & ML) / CSD: HOD profile page exists (computer-science-ai-ml/hod-profile/) but was not fetched within budget.
- Computer Science & Engineering (Data Science); Mechanical; Basic Science: HOD profile page exists but was not fetched within budget.
- Pages used: https://gnits.ac.in/academics/bachelors/b-tech-in-computer-science-engineering/hod-profile/ , https://gnits.ac.in/academics/bachelors/b-tech-in-electrical-and-electronics-engineering/eee-hod-profile/ , https://gnits.ac.in/academics/bachelors/b-tech-in-electronics-and-communication-engineering/hod-profile/

## Band 151-200: G.L.Bajaj Institute of Technology and Management (gaps)
Official site: https://www.glbitm.org

- No head email for 12 of 12: Computer Science and Engineering, Computer Sc. & Engg. (AI), Computer Sc. & Engg. (AIML), Computer Sc. & Engg. (Data Science), Computer Sc. & Information Technology, Electrical and Computer Engineering, Electronics and Communication Engineering, Mechanical Engineering Department, Applied Science and Humanities, Master of Business Administration, Master of Computer Applications, Information Technology.
- No HOD emails found by fetch; department pages refused WebFetch and IT contact email is Cloudflare-hidden, so check dept_overview.aspx pages in a browser.
- Computer Science and Engineering; Computer Sc. & Engg. (AI); Computer Sc. & Engg. (Data Science); Computer Sc. & Information Technology; Electronics and Communication Engineering; Mechanical Engineering Department; Applied Science and Humanities; Master of Business Administration; Master of Computer Applications: Named in office order dated 02.07.2025; no email published.
- Computer Sc. & Engg. (AIML): Listed as HOD(Ic) (in charge) in the 02.07.2025 office order; no email published.
- Electrical and Computer Engineering: Office order says HOD-EE while the site menu names the department Electrical and Computer Engineering; no email published.
- Information Technology: IT page names no head and hides its contact email behind Cloudflare; not in the 2025 office order.
- Pages used: https://www.glbitm.org/Uploads/image/Heads-Committee20251.PDF

## Band 151-200: GLA University (gaps)
Official site: https://www.gla.ac.in

- No head email for 5 of 5: Department of Electronics & Communication, Department of Computer Engineering & Applications, Department of Electrical Engineering, Department of Mechanical Engineering, Department of Civil Engineering.
- No HOD emails published; names only. Check whether EE and ECE really share one head.
- Department of Electronics & Communication: Same person is also named head of Electrical Engineering on the EE page; no HOD email published.
- Department of Electrical Engineering: Named head of EE on the /academics/ EE page and also head of ECE on the ECE page; the /department/ EE page was not read.
- Pages used: https://gla.ac.in/academics/department-of-electrical-engineering , https://www.gla.ac.in/department/department-of-civil-engineering , https://www.gla.ac.in/department/department-of-computer-engineering-applications

## Band 201-300: GMR Institute of Technology (gaps)
Official site: https://gmrit.edu.in/

- No head email for 1 of 1: Information Technology.
- Site's /du/ contact, faculty directory and school pages refused fetches; need a browser to find HOD names and emails.
- Information Technology: Department page names no HOD.

## Band 201-300: Galgotias College of Engineering & Technology (gaps)
Official site: https://galgotiacollege.edu/

- No head email for 9 of 9: Computer Science & Engineering, Electrical Engineering, Mechanical Engineering, Information Technology, Civil Engineering, Electrical and Electronics Engineering, Applied Science and Humanities, Computer Applications (MCA), Business Administration.
- No HOD emails published; names only. EEE, ASH, MCA, MBA and other HOD pages not read.
- Electrical and Electronics Engineering; Applied Science and Humanities; Computer Applications (MCA); Business Administration: HOD message page exists but was not fetched within budget.
- Pages used: https://galgotiacollege.edu/civil-engineering/message-from-hod , https://galgotiacollege.edu/computer-science-and-engineering/message-from-hod , https://galgotiacollege.edu/electrical-engineering/message-from-hod

## Band 101-150: Galgotias University (gaps)
Official site: https://www.galgotiasuniversity.edu.in

- No head email for 7 of 7: Department of Civil Engineering, Department of Electrical, Electronics and Communication Engineering, Department of Mechanical Engineering, Department of Computer Science and Engineering (CSE), Department of Artificial Intelligence and Machine Learning (AIML), Department of Artificial Intelligence and Data Science (AIDS), Department of Cyber Security (CyS).
- No HOD names or emails published on department pages; fill by hand.

## Band 201-300: Gandhi Engieering College (GEC) (gaps)
Official site: https://www.gec.edu.in/

- No head email for 7 of 7: School of Computer Science & Engineering, School of Electronics & Communication Engineering, School of Electrical Sciences, School of Civil Engineering, School of Mechanical Engineering, School of Management Studies, School of Pharmacy.
- No HOD names or emails readable; faculty list is a scanned PDF (needs OCR or manual reading); site emails are Cloudflare-hidden. Only the CSE school page was checked.
- School of Computer Science & Engineering: School page names no head.

## Band 201-300: Gandhi Institute for Technological Advancement (GITA), Bhubaneswar (gaps)
Official site: https://gita.edu.in/

- No head email for 11 of 11: Computer Science & Engineering, Civil Engineering, Mechanical Engineering, Electrical Engineering, Electronics & Communication Engineering, Electrical and Electronics Engineering, CSE (Cyber Security), CSE (AIML), CSE (Data Science), Master of Computer Application, Master of Business Administration.
- No HOD emails published; names only. CSE specialisation, MCA, MBA and Basic Science pages not read.
- Electrical and Electronics Engineering: Listed as 'Associate Professor and Head'.
- CSE (Cyber Security); CSE (AIML); CSE (Data Science); Master of Computer Application; Master of Business Administration: Not fetched within budget.
- Pages used: https://gita.edu.in/ce.php , https://gita.edu.in/cse.php , https://gita.edu.in/ece.php

## Band 201-300: Gandhi Institute of Engineering and Technology University (GIET University) (gaps)
Official site: https://www.giet.edu

- No head email for 8 of 8: Mechanical Engineering, Civil Engineering, Computer Science & Engineering, Electronics & Communication Engineering, Biotechnology, Master of Computer Application, Basic Science & Humanities, Master of Science.
- No HOD emails seen; CSE, ECE, Biotechnology and MCA HOD pages need a browser (JavaScript-only); other departments not read.
- Computer Science & Engineering; Electronics & Communication Engineering; Biotechnology; Master of Computer Application: HOD page loaded empty (JavaScript).
- Basic Science & Humanities; Master of Science: Not fetched within budget.
- Pages used: https://www.giet.edu/departments/civil-engineering/about-us/hod/ , https://www.giet.edu/departments/mechanical-engineering/about-us/hod/

## Band 101-150: Gandhi Institute of Technology And Management (GITAM) (gaps)
Official site: https://www.gitam.edu

- No head email for 6 of 6: Mechanical Engineering, Civil Engineering, Electrical, Electronics and Communication Engineering, Biotechnology, Artificial Intelligence and Data Science, Computer Science and Systems Engineering.
- HOD names only, no emails published; CSE school departments have no named heads.
- Mechanical Engineering: Read from the older gitam-school-technology-visakhapatnam URL, not the current school page.
- Pages used: https://www.gitam.edu/gitam-school-technology-visakhapatnam/departments/mechanical-engineering , https://www.gitam.edu/visakhapatnam/biotechnology , https://www.gitam.edu/visakhapatnam/civil-engineering

## Band 201-300: Godavari Institute of Engineering & Technology (missing)
Official site: https://giet.ac.in/

- Nothing could be read: fetch_refused.
- Site refused most fetches; the academic council and department pages need a browser. ggu.edu.in (Godavari Global University) pages appeared in search but were not used as a source.

## Band 151-200: Goka Raju Ranga Raju Institute of Engineering & Technology (gaps)
Official site: https://www.griet.ac.in

- No head email for 9 of 9: EEE, ME, ECE, CSE, IT & CSIT, CE, BSH, AI&ML, DS, CSBS and AI, CSE-DS/CSBS.
- No HOD emails published; head names changed for most departments since the AICTE Mandatory Disclosure.
- EEE: The current HODs page names Dr. P Srividya Devi; the AICTE Mandatory Disclosure 2025-26 named Dr V.Vijaya Rama Raju. No email published.
- ME: The current HODs page names Dr B Ch Nookaraju; the AICTE Mandatory Disclosure 2025-26 named Dr A. Anitha Lakshmi. No email published.
- ECE: The current HODs page names Dr. K Jamal; the AICTE Mandatory Disclosure 2025-26 named Dr. Ch. Usha Kumari. No email published.
- CSE: Same head on the HODs page and the AICTE Mandatory Disclosure 2025-26; no email published.
- IT & CSIT: The current HODs page names Dr. Y Jeevan Nagendra Kumar; the AICTE Mandatory Disclosure 2025-26 named Dr.Y. J. Nagendra Kumar. No email published.
- CE: The current HODs page names Dr. T Srinivas; the AICTE Mandatory Disclosure 2025-26 named Dr. G.V.V. Satyanarayana. No email published.
- BSH: HODs page lists this as H&S; the AICTE Mandatory Disclosure named Dr.M.Sridhar. No email published.
- AI&ML, DS, CSBS and AI: HODs page lists Dr. G. Karuna as head of CSE-AIML only; CSE-DS/CSBS has its own head (added separately). No email published.
- CSE-DS/CSBS: Listed separately on the HODs page; no email published.
- Pages used: https://griet.ac.in/administration/hods

## Band 151-200: Guru Ghasidas Vishwavidyalaya (check)
Official site: https://www.ggu.ac.in

- Six of seven HOD emails are personal Gmail/Yahoo addresses; CSE page also lists hodcse@ggv.ac.in in its contact section.
- Department of Chemical Engineering: Email is a personal Gmail address shown in the HOD block; the page contact-details section lists hodchemicalggv@gmail.com for the department.
- Department of Civil Engineering: Gmail address, not on the college domain; the same person is also shown as Dean.
- Department of Computer Science & Engineering: Personal Gmail address in the HOD block; the contact-details section lists hodcse@ggv.ac.in (domain ggv.ac.in differs from ggu.ac.in).
- Department of Electronics and Communication Engineering: Gmail address, not on the college domain.
- Department of Industrial & Production Engineering: Personal Yahoo address, not on the college domain.
- Department of Information Technology: Personal Gmail address, not on the college domain.
- Pages used: https://ggu.ac.in/department/chemengg/ , https://ggu.ac.in/department/civil/ , https://ggu.ac.in/department/cse/

## Band 101-150: Guru Gobind Singh Indraprastha University (gaps)
Official site: https://ipu.ac.in

- No head email for 6 of 8: University School of Biotechnology, University School of Basic & Applied Sciences, University School of Environment Management, University School of Artificial Intelligence, Robotics & Digital Technologies (USARD), University School of Design & Innovation, (USDI), University School of Architecture & Planning.
- Dean emails for USBT, USBAS, USEM, USARD/USDI and USAP need checking on each school's faculty page.
- University School of Information, Communication & Technology: Schools page names him Dean; the email (written udayan [AT] ipu.ac.in) is his personal entry on the school faculty list, not labelled as the Dean's.
- University School of Chemical Technology: Schools page names him Dean; the email (written tapan [AT] ipu.ac.in) is his personal entry on the school faculty list, not labelled as the Dean's.
- University School of Biotechnology; University School of Basic & Applied Sciences; University School of Environment Management; University School of Architecture & Planning: Dean name only; no email read.
- University School of Artificial Intelligence, Robotics & Digital Technologies (USARD): Dean name only; USAR page links the Dean only to an external Samarth profile.
- University School of Design & Innovation, (USDI): Dean name only; same person heads USARD.
- Pages used: https://ipu.ac.in/schools.php , https://ipu.ac.in/usct/usctfacultymain.php , https://ipu.ac.in/usict/usictsfacultymain.php

## Band 201-300: Guru Jambheshwar University of Science and Technology (gaps)
Official site: https://www.gjust.ac.in

- No head email for 1 of 15: Environmental Science & Engineering.
- Personal Gmail/Yahoo addresses are listed for several chairpersons; Environmental Science & Engineering has no chairperson on the list. Other faculties (humanities, law, etc.) were left out by design.
- Department of Computer Science & Engineering; Department of Artificial Intelligence and Data Science; Department of Food Technology; Department of Mathematics; Department of Zoology: Email is a personal webmail address, not on the university's own domain.
- Environmental Science & Engineering: Listed under Engineering & Technology but not in the chairperson list.
- Pages used: https://www.gjust.ac.in/Page/Index_DeanFaculty/Chairperson-Incharges/52

## Band 201-300: Harcourt Butler Technical University (gaps)
Official site: https://hbtu.ac.in/

- No head email for 11 of 11: Biochemical Engineering, Chemical Engineering, Chemistry, Biotechnology, Pharmaceutical Sciences, Electrical Engineering, Plastic Technology, Mechanical Engineering, Physics, Computer Science & Engineering, Civil Engineering.
- Not revisited in retry 6 (time); department pages still need opening in a browser for Cloudflare-hidden emails and CSE/Civil heads.
- Biochemical Engineering: Department page names Dr. Lalit Kumar Singh as head (as 'Professor & Head' and 'Associate Professor & Head'), but a Feb 2026 office circular on hbtu.ac.in/address/ names Prof. Ajay Kumar Singh for Biochemical Engineering; email Cloudflare-hidden.
- Chemical Engineering; Chemistry: HOD email is hidden by Cloudflare email protection on the page, so it could not be read.
- Biotechnology; Pharmaceutical Sciences; Electrical Engineering; Plastic Technology: Name comes from a dated office circular title on the site's address page (Feb 2026 or earlier), not a department page; email not given.
- Mechanical Engineering: Name comes from a dated office circular title on the site's address page (Feb 2026 or earlier), not a department page; email not given. Circular dated Sept 2025.
- Physics: Name comes from a dated office circular title on the site's address page (Feb 2026 or earlier), not a department page; email not given. Circular dated Apr 2025.
- Computer Science & Engineering; Civil Engineering: Not found within budget.
- Pages used: https://hbtu.ac.in/?p=1780 , https://hbtu.ac.in/?p=3974 , https://hbtu.ac.in/?p=4729

## Band 101-150: Hindustan Institute of Technology and Science (gaps)
Official site: https://hindustanuniv.ac.in

- No head email for 14 of 14: Computer Science and Engineering (CSE), Electronics and Communication Engineering (ECE), Electrical and Electronics Engineering (EEE), Mechanical Engineering, Aerospace Engineering, Automobile Engineering, Mechatronics, Civil Engineering, Biotechnology, Computer Applications (SBAS), Computer Science (SBAS), Food Technology (SBAS), Mathematics (SBAS), Pharmacy.
- No HOD emails published; names only from the faculty page.
- Computer Science and Engineering (CSE): Faculty page names him HOD CSE; the old CSE subsite (2022 text) names Dr. Thangakumar as Head. No email published.
- Electronics and Communication Engineering (ECE); Electrical and Electronics Engineering (EEE); Mechanical Engineering; Aerospace Engineering; Automobile Engineering; Mechatronics; Biotechnology; Computer Applications (SBAS); Computer Science (SBAS); Food Technology (SBAS); Mathematics (SBAS); Pharmacy: Name from designation on faculty page; no email published.
- Civil Engineering: Listed as HOD (i/c); no email published.
- Pages used: https://hindustanuniv.ac.in/academics/our-faculty

## Band 201-300: Hindusthan College of Engineering and Technology (check)
Official site: https://hicet.ac.in/

- Academic Council list is undated; check that the Civil and CSE emails are right, since their links point to hodit@hicet.ac.in.
- Department of Civil Engineering: Text shows civilhod@hicet.ac.in but the mailto link behind it points to hodit@hicet.ac.in.
- Department of Computer Science and Engineering: Text shows csehod@hicet.ac.in but the mailto link behind it points to hodit@hicet.ac.in.
- Department of Electrical and Electronics Engineering; Department of Electronics and Communication Engineering; Department of Information Technology; Department of Mechanical Engineering; Department of Mechatronics Engineering; Department of Agriculture Engineering; Department of Biomedical Engineering; Department of Chemical Engineering; Department of Artificial Intelligence & Machine Learning; Department of Science and Humanities; Department of Management Sciences; Department of Computer Applications: Generic HOD address.
- Department of Electronics and Instrumentation Engg.: Source is the AICTE 2023-24 disclosure, not the current Academic Council page.
- Pages used: https://hicet.ac.in/academic-council.html , https://hicet.ac.in/files/AICTE%202023-24.pdf

## Band 201-300: IES College of Technology, Bhopal (gaps)
Official site: https://www.iesbpl.ac.in/

- No head email for 6 of 6: Mechenical Engineering, Civil Engineering, Computer Science & Engineering, Electrical & Electronics Engg., Electronics & Communication Engg., Fire Technology and Safety.
- No HOD names or emails published on the group site; heads need to be found by hand.

## Band 101-150: Indian Institute of Information Technology Allahabad (check)
Official site: https://www.iiita.ac.in

- Department of Information Technology; Department of Applied Science; Department of Management Studies: Email from the institute telephone directory PDF (undated, file named Nov); HOD page itself lists no emails.
- Department of Electronics & Communication: Email from the institute telephone directory PDF (undated, file named Nov); HOD page itself lists no emails. HOD page writes the name as Dr. Ashutosh Kr. Singh.
- Pages used: https://www.iiita.ac.in/sites/default/files/Teplephone%20directory%20Nov.pdf

## Band 151-200: Indian Institute of Information Technology Design & Manufacturing Kancheepuram (check)
Official site: https://www.iiitdm.ac.in

- School Of Interdisciplinary Design and Innovation: Address is hos- (head of school) rather than hod-; generic role address.
- Pages used: https://iiitdm.ac.in/administration/department-heads/mechanical , https://www.iiitdm.ac.in/administration/department-heads/computer-science , https://www.iiitdm.ac.in/administration/department-heads/electronics-and-communication

## Band 101-150: Indian Institute of Information Technology, Design and Manufacturing, Jabalpur (check)
Official site: https://www.iiitdmj.ac.in

- ME Discipline; ECE Discipline; Design Discipline; CSE Discipline; NS Discipline; Liberal Arts (With merging of Humanities); SM Discipline: Senate page shows no date for this composition.
- Pages used: https://www.iiitdmj.ac.in/administration/senate.php

## Band 201-300: Indian Institute of Information Technology, Guwahati (gaps)
Official site: https://www.iiitg.ac.in

- No head email for 1 of 4: Science & Mathematics.
- Confirm the current CSE head (Rohit Tripathi vs Moumita Roy) and find an email for the Science & Mathematics head.
- Computer Science and Engineering: The contact page names Dr. Rohit Tripathi as CSE head, but the CSE department page names Dr. Moumita Roy as HoD; the address is generic.
- Electronics & Communication Engineering: HoD named on the ECE department page; the email is from his personal profile page, which does not say Head.
- Pages used: https://www.iiitg.ac.in/contact , https://www.iiitg.ac.in/department/humanities-social-sciences , https://www.iiitg.ac.in/department/science-mathematics

## Band 201-300: Indian Institute of Petroleum and Energy (gaps)
Official site: https://iipe.ac.in

- No head email for 2 of 4: Department of Humanities and Sciences, Department of Mechanical Engineering.
- No HOD names published; find heads for all four departments and emails for Mechanical and Humanities and Sciences.
- Department of Chemical Engineering: Generic address under 'Email Us'; the page does not name the head.
- Department of Petroleum Engineering and Earth Sciences: Generic address shown under the department address without a label; the head is not named.
- Pages used: https://iipe.ac.in/Chemicalengg , https://petro.iipe.ac.in/

## Band 101-150: Indian Institute of Technology Goa (gaps)
Official site: https://iitgoa.ac.in

- No head email for 1 of 9: Interdisciplinary.
- Pages name Program Chairs only; confirm whether they act as heads, and read the Interdisciplinary page.
- Computer Science and Engineering; Mathematics; Electrical Sciences; School of Physical Sciences; School of Humanities and Social Sciences; School of Mechanical Sciences: Page titles this person Program Chair, not Head; email is a generic program-chair address.
- Chemistry: Page titles this person Program Chair, not Head; email is a generic program-chair address. Written chemistry-program.chair{@}iitgoa.ac.in.
- CME: Page titles this person Program Chair, not Head; email is a generic program-chair address. Department full name not stated on the page read.
- Interdisciplinary: Page not read (fetch budget).
- Pages used: https://iitgoa.ac.in/chairs-head-chemistry/ , https://iitgoa.ac.in/chairs-head-cme/ , https://iitgoa.ac.in/chairs-head-computer/

## Band 201-300: Indira Gandhi Delhi Technical University for Women (gaps)
Official site: https://igdtuw.ac.in

- No head email for 8 of 8: Computer Science and Engineering, Electronics and Communication Engineering, Information Technology, Mechanical and Automation Engineering, Applied Sciences & Humanities, Architecture and Planning, Management, Artificial Intelligence and Data Science.
- HoD names only; no HoD emails found on the official site.
- Information Technology: The IT department's own HoD page writes the name as Prof. Amar K Mohapatra.
- Pages used: https://igdtuw.ac.in/departments.php

## Band 151-200: Institute of Aeronautical Engineering (check)
Official site: https://www.iare.ac.in

- Artificial Intelligence and Machine Learning (CSE) Division-I; Artificial Intelligence and Machine Learning (CSE) Division-II: Same hod-aiml address is listed for both AIML division heads.
- Pages used: https://www.iare.ac.in/?q=Phone-Directory

## Band 151-200: Institute of Engineering and Management (gaps)
Official site: https://iem.edu.in/

- No head email for 4 of 6: Electronics & Communication Engineering, Mechanical Engineering, Computer Science & Engineering, AIML.
- Read cse.iem.edu.in and aiml.iem.edu.in (JavaScript) in a browser; ECE and ME head emails not shown; Dean page email is Cloudflare-hidden.
- Information Technology: Signature on the IT page calls her Head of the Department of Computer Science, not IT; personal address.
- Electrical Engineering: Personal address, not a generic HOD address.
- Electronics & Communication Engineering: Dean (Academics) page spells the name Malay Gangopadhyay; its email there is Cloudflare-hidden.
- Computer Science & Engineering: Department subdomain not read (fetch budget).
- AIML: Subdomain returned only metadata (JavaScript).
- Pages used: https://ece.iem.edu.in/ , https://ee.iem.edu.in/ , https://it.iem.edu.in/

## Band 151-200: Integral University (check)
Official site: https://iul.ac.in

- HOD names missing for Computer Application and ECE.
- Civil Engineering: Page also lists a personal address, syedaqeel@iul.ac.in.
- Computer Application; Electronics & Communication Engineering: H.O.D. row has no name beside it.
- Electrical Engineering: Page also lists a personal address, atifsiddiqui@iul.ac.in.
- Mechanical Engineering: Page also lists a personal address, bharti.pk@iul.ac.in.
- Pages used: https://iul.ac.in/BE/Overview.aspx , https://iul.ac.in/CA/Overview.aspx , https://iul.ac.in/CE/Overview.aspx

## Band 201-300: International Institute of Information Technology (missing)
Official site: https://www.iiitnr.ac.in

- Nothing could be read: fetch_refused.
- Site refused every fetch (robots.txt unreachable); needs a browser to read department and HoD pages.

## Band 151-200: Islamic University of Science & Technology, Pulwama (gaps)
Official site: https://www.iust.ac.in

- No head email for 9 of 9: Department of Civil Engineering, Department of Computer Science, Department of Computer Science and Engineering, Department of Electronics and Communication Engineering, Department of Electrical Engineering, Department of Mechanical Engineering, Department of Chemistry, Department of Mathematical Sciences, Department of Physics.
- Fetch budget ran out; open each department page (centre-default/department-default) in a browser for HOD names and emails.
- Department of Civil Engineering; Department of Computer Science; Department of Computer Science and Engineering; Department of Electronics and Communication Engineering; Department of Electrical Engineering; Department of Mechanical Engineering; Department of Chemistry; Department of Mathematical Sciences; Department of Physics: Department page not read (fetch budget ran out).

## Band 151-200: J.C. Bose University of Science and Technology, YMCA (gaps)
Official site: https://jcboseust.ac.in

- No head email for 2 of 14: Communication & Media Technology, Life Sciences.
- Confirm chairpersons whose profiles do not state the role (EE, Electronics, ME, Management, Chemistry, Energy) and the Civil Engineering chairperson; Communication & Media Technology and Life Sciences link only to off-site profiles.
- Computer Science and Engineering: Personal address on the chairperson's profile page, not a generic HOD address.
- Computer Science and Applications: Profile states 'Chairperson - Computer Applications'; personal address, not a generic chairperson mailbox.
- Electrical Engineering; Electronics Engineering; Mechanical Engineering; Chemistry; Centre for Energy Studies: Pairing is from the contact page's Chairpersons link to this profile; the profile itself does not mention a chairperson charge.
- Management Studies: Pairing is from the contact page's Chairpersons link to this profile; the profile itself does not mention a chairperson charge. Listed as Assistant Professor.
- Civil Engineering: Contact page links Civil Engineering to the same profile as Environmental Sciences, and that profile names only the Environmental Sciences chairpersonship; may be a link error.
- Communication & Media Technology; Life Sciences: Contact page links this chairperson to an off-site IRINS profile, which was not used.
- Pages used: https://www.jcboseust.ac.in/teacher_profile?id=121 , https://www.jcboseust.ac.in/teacher_profile?id=139 , https://www.jcboseust.ac.in/teacher_profile?id=162

## Band 201-300: JIS College of Engineering (gaps)
Official site: https://www.jiscollege.ac.in/

- No head email for 4 of 8: Computer Science and Engineering, Electronics and Communication Engineering, Civil Engineering, CSE(AIML) & CST.
- CSE, ECE, Civil and AIML pages need a browser (redirect loop); IT head name missing.
- Electrical Engineering; Mechanical Engineering; Biomedical Engineering: Email is on jisgroup.org, the JIS Group domain, not the college's jiscollege.ac.in.
- Information Technology: Email is on jisgroup.org, the JIS Group domain, not the college's jiscollege.ac.in. The head is not named; the address is under 'Quick Contact'.
- Pages used: https://jiscollege.ac.in/it/inner-page-Vission-Mission.html , https://www.jiscollege.ac.in/bme/hod-msg.php , https://www.jiscollege.ac.in/ee/hod.php

## Band 151-200: JSPM's Rajarshi Shahu College of Engineering (gaps)
Official site: https://www.jspmrscoe.edu.in

- No head email for 4 of 11: Computer Science & Business Systems, Engineering Science and Humanities, MBA, MCA & BCA.
- Contact pages for CSBS, Engineering Sciences and Humanities, MBA and MCA/BCA not read (fetch budget); Computer Engineering mailto link differs from the displayed email.
- Computer Engineering: The displayed email is hod_comp@jspmrscoe.edu.in but the page's mailto link points to svkedar_comp@jspmrscoe.edu.in.
- Electronics & Telecommunication Engineering: The published email is a gmail.com address, not on the college's own domain.
- Pages used: https://www.jspmrscoe.edu.in/ComputerEngineering/contact-us , https://www.jspmrscoe.edu.in/automation-and-robotics/contact-us , https://www.jspmrscoe.edu.in/civil-engineering/contact-us

## Band 201-300: JSS Science and Technology University (gaps)
Official site: https://jssstuniv.in/

- No head email for 4 of 5: Computer Science and Engineering, Electronics and Communication Engineering, Electronics and Instrumentation Engineering, Mathematics.
- Main site is JavaScript-only and needs a browser; heads named mainly in a 2022 document, with no emails except one for Computer Applications.
- Computer Applications: Email is from a 2023 BoS list on the older sjce.ac.in domain; the 2025 list names the same head without an email.
- Computer Science and Engineering; Electronics and Communication Engineering; Electronics and Instrumentation Engineering; Mathematics: Head named in a 2022 document only.
- Pages used: https://oldsite.jssstuniv.in/wp-content/uploads/2022/11/Bos-final-2022-cs_final.pdf , https://oldsite.jssstuniv.in/wp-content/uploads/2023/09/BoS-Members-List.pdf

## Band 201-300: Jamia Hamdard (check)
Official site: https://www.jamiahamdard.ac.in

- Only CSE found under SEST; check whether other engineering departments exist and confirm the CSE head's email.
- Dept. of Computer Science & Engineering: Named Head in the List of Deans and Heads; the email is from her older CV (lists her as Associate Professor). She is also Dean SEST, whose page gives deansest@jamiahamdard.ac.in.
- Pages used: http://www.jamiahamdard.ac.in/pdf/sest/cv/4.pdf

## Band 151-200: Jawaharlal Nehru Technological University Anantapur (missing)
Official site: https://www.jntua.ac.in

- Nothing could be read: page_empty_or_js_only.
- jntua.ac.in is a JavaScript-only site; open the JNTUA College of Engineering Anantapur department pages in a browser to read heads and emails.

## Band 101-150: Jawaharlal Nehru Technological University, Kakinada (gaps)
Official site: https://www.jntuk.edu.in

- No head email for 1 of 11: Management Studies.
- Management Studies page shows a different head (Meera Saheb) from the administration page (Murali Krishna); confirm which is current.
- Civil Engineering; Electronics and Communication Engineering; Electrical and Electronics Engineering; Mechanical Engineering: Personal address on the department page, shown as the HOD's email.
- Computer Science and Engineering: Department page shows this as the HOD's email, but a separate address hodcse.ucek@jntucek.ac.in appears under another faculty member's entry.
- PE and PCE: HOD Desk on the PE and PCE page gives this email; the same text names his department as Mechanical Engineering.
- Physics: Listed in the H&BS page HOD Desk and as Professor & Head in its faculty list.
- Chemistry: Listed as Assistant Professor & Head on the H&BS page.
- H&BS: Administration page names him H&BS head; the H&BS page shows this email under his Mathematics head entry.
- Management Studies: The Management Studies page HOD Desk instead shows Dr. Koppanati Meera Saheb (meerasaheb@jntucek.ac.in), apparently copied text; no email stated for Murali Krishna.
- Pages used: https://jntucek.ac.in/departments?page=CE , https://jntucek.ac.in/departments?page=CSE , https://jntucek.ac.in/departments?page=EEE

## Band 101-150: Jaypee Institute of Information Technology (gaps)
Official site: https://www.jiit.ac.in

- No head email for 2 of 9: Mechanical Engineering and Design, Computer Applications.
- Heads of Mechanical Engineering and Design and of Computer Applications not confirmed.
- Computer Science & Engineering and Information Technology: Read in the cloud browser; designation PROFESSOR and Head of Department.
- Electronics and Communication Engineering: Read in the cloud browser; designation Dean and Head of Department.
- Biotechnology: Personal email; designation Head of Department (Biotechnology and Chemistry).
- Chemistry: Same head as Biotechnology; personal email.
- Physics and Materials Science and Engineering: Personal email.
- Mathematics: Personal email; designation Professor and Head.
- Humanities and Social Sciences: Personal email; designation Dean (HSS) & HOD.
- Mechanical Engineering and Design: Filtered list for this department showed only the ECE heads (Arti Noor, Jitendra Mohan), so the filter may not have applied; head not confirmed.
- Computer Applications: Not read.
- Pages used: https://www.jiit.ac.in/heads-and-faculties , https://www.jiit.ac.in/prospective-student/faculty?department=computer-science-and-it , https://www.jiit.ac.in/prospective-student/faculty?department=electronics-and-communication

## Band 201-300: Jaypee University of Information Technology (gaps)
Official site: https://www.juit.ac.in

- No head email for 3 of 6: Biotechnology & Bioinformatics, Mathematics, Physics and Materials Science.
- Find heads and emails for Biotechnology & Bioinformatics, Mathematics and Physics (fetch limit reached).
- Electronics & Communication Engineering: Email is on juitsolan.in, not the university's juit.ac.in.
- Computer Science & Engineering and Information Technology (CSE&IT): Two heads listed: Vivek Kumar Sehgal (Emerging Technologies Group) and Prof. Dr. Pradeep Kumar Gupta (Core Computing Group, pradeepkumar.gupta@juitsolan.in).
- Civil Engineering: Faculty page also lists a gmail address, ashish.fce@gmail.com.
- Pages used: https://www.juit.ac.in/civil-engineering/civil-engineering-faculty , https://www.juit.ac.in/computer-science-engineering-information-technology/contact-cse-it , https://www.juit.ac.in/contact-ece-department

## Band 201-300: Jss Academy Of Technical Education, Noida (check)
Official site: https://jssaten.ac.in/

- Computer Science & Engineering: She is listed as In-Charge HOD.
- Civil Engineering: Page gives the designation as both 'Associate Professor & Head' and 'Assistant Professor & HOD'.
- Master of Computer Application (MCA): Listed as 'Assistant Professor & In-charge HOD'.
- Mathematics Department: Faculty table also lists a personal address, Parashar_b@jssaten.ac.in.
- English Department: Faculty table also lists a personal address, deepatyagi@jssaten.ac.in.
- Pages used: https://jssaten.ac.in/civil_engg , https://jssaten.ac.in/cs_engg , https://jssaten.ac.in/ec_engg

## Band 201-300: K. Ramakrishnan College of Engineering (gaps)
Official site: https://krce.ac.in

- No head email for 8 of 10: Computer Science and Engineering, Electrical and Electronics Engineering, Artificial Intelligence and Data Science, Mechanical Engineering, Master of Business Administration, Computer Science and Engineering (Artificial Intelligence and Machine learning), Computer Science and Business Systems, Science & Humanities.
- HOD emails missing for most departments; names come mostly from the 2025-26 mandatory disclosure.
- Computer Science and Engineering: Department page names no head; name taken from the AICTE mandatory disclosure (AY 2025-26).
- Electrical and Electronics Engineering: Mandatory disclosure also lists Mr. G. Gabriel Santhosh Kumar as Addl. HOD/EEE.
- Mechanical Engineering: Department page names no head; name from the mandatory disclosure.
- Computer Science and Engineering (Artificial Intelligence and Machine learning): Listed as HOD/AI&DS& AIML, shared with AI&DS.
- Information Technology: Address is a generic department address shown in the head's faculty-table row, not clearly personal.
- Science & Humanities: Mandatory disclosure names subject heads only (English, Maths, Chemistry, Physics), no single department head.
- Pages used: https://krce.ac.in/electrical-and-electronics-engineering.html , https://krce.ac.in/electronics-and-communication-engineering.html , https://krce.ac.in/information-technology.html

## Band 201-300: K. Ramakrishnan College of Technology (gaps)
Official site: https://krct.ac.in

- No head email for 9 of 9: Civil Engineering, Electronics & Communication Engineering, Electrical & Electronics Engineering, Mechanical Engineering, Science & Humanities, Computer Science & Engineering, Artificial Intelligence & Data Science, CSE (Artificial Intelligence & Machine Learning), Information Technology.
- No HOD names or emails found; Faculty List and Mandatory Disclosure links look JavaScript-only and need a browser.

## Band 151-200: KIET Group of Institutions (gaps)
Official site: https://www.kiet.edu

- No head email for 3 of 11: Electrical & Electronics Engineering, Electrical and Computer Engineering (ELCE), Computer Applications.
- Names on the Important Functionaries page are not readable as text and HOD pages for CSE, IT, Civil and ME were not found by id; check them in a browser. Two Computer Applications pages name different heads.
- Information Technology: Page pairs the title 'Dean IT Services, Professor & HoD (IT)' with this email but shows no name.
- Civil Engineering: Page pairs 'Dean, B.Tech 1st year and Applied Science & HoD Civil' with this email but shows no name.
- CSE (AI&ML) and CSE (AI): Page pairs 'Professor, HoD CSE (AI&ML), HoD CSE (AI)' with this email but shows no name.
- Mechanical Engineering: Page pairs 'HoD ME' with this email but shows no name.
- MBA: Page pairs 'Professor & HoD (MBA)' with this email but shows no name.
- Humanities & Social Science: Page pairs 'HoD (Humanities & Social Science)' with this email but shows no name.
- Applied Sciences & Humanities: Name from the department HOD page (HOD, B.Tech I Year and Applied Science Group-I); email from the Important Functionaries block, which shows no name. Dr. Rashid Ali is named HOD for Group-II.
- Electrical and Computer Engineering (ELCE): The page names him as Dean, not as HOD.
- Computer Applications: Titled Professor and Dean, not HOD; another page (https://kiet.edu/home/department_wise_detail/MTI=/hod) shows Dr. Ajay Kumar Shrivastava in a Dean's Message for Computer Applications.
- Pages used: https://www.kiet.edu/home/department_wise_detail/MQ==/hod , https://www.kiet.edu/home/department_wise_detail/MjU=/hod , https://www.kiet.edu/home/department_wise_detail/NA==/hod

## Band 151-200: KLE Technological University (gaps)
Official site: https://www.kletech.ac.in

- No head email for 13 of 13: School of Computer Science and Engineering, School of Mechanical Engineering, School of Civil Engineering, School of Electronics & Communication Engineering, Department of Electrical and Electronics Engineering, Department of Automation & Robotics, Department of Biotechnology, School of Architecture, Department of Computer Application, CSE Artificial Intelligence, Electronics Engineering VLSI Design & Technology, School of Management Studies and Research, Department of Commerce.
- No HOD emails published; names only (from the Academic Council member list).
- School of Computer Science and Engineering: The Academic Council page spells the name 'Dr. Vijaylaxmi M.' (Head, CSE).
- Pages used: https://www.kletech.ac.in/about/board-of-governors/council/academic-council , https://www.kletech.ac.in/hubballi/academic/schools-departemts/socse , https://www.kletech.ac.in/hubballi/department.aspx?deptid=4

## Band 101-150: KPR Institute of Engineering and Technology (gaps)
Official site: https://kpriet.ac.in

- No head email for 16 of 17: Artificial Intelligence & Data Science, Biomedical Engineering, Chemical Engineering, Civil Engineering, Computer Science and Engineering (AIML), Computer Science and Engineering (Cyber Security), Computer Science and Business Systems, Electronics and Communication Engineering, Electrical and Electronics Engineering, Electronics Engineering (VLSI), Information Technology, Mechanical Engineering, Mechatronics Engineering, Engineering Mathematics, Engineering Physics, Engineering Chemistry.
- Open the faculty-details profile of each named head (URLs pattern from the department pages) to read emails; VLSI and Cyber Security heads not found.
- Artificial Intelligence & Data Science; Chemical Engineering; Civil Engineering; Computer Science and Business Systems; Electronics and Communication Engineering; Electrical and Electronics Engineering; Mechatronics Engineering; Engineering Physics; Engineering Chemistry: Designation "Professor & Head"; no email on the department page and the profile page was not opened (page budget).
- Biomedical Engineering; Engineering Mathematics: Designation "Assistant Professor lll & HoD"; no email on the department page and the profile page was not opened (page budget).
- Computer Science and Engineering: Profile says Professor & Head, COMPUTER SCIENCE AND ENGINEERING; email is the profile mailto link (read in browser).
- Computer Science and Engineering (AIML): Designation "Assistant Professor - lll & HoD i/c"; no email on the department page and the profile page was not opened (page budget).
- Computer Science and Engineering (Cyber Security): Department page returned a server error on fetch.
- Electronics Engineering (VLSI): Department page Faculty Members section is empty; no head named.
- Information Technology: Designation "Associate Professor & HoD"; no email on the department page and the profile page was not opened (page budget).
- Mechanical Engineering: Designation PROFESSOR & HoD INCHARGE; no email on the page.
- Pages used: https://kpriet.ac.in/faculty-details/CS147/dr-miruna-joe-amali-s , https://kpriet.ac.in/index.php/aiml , https://kpriet.ac.in/index.php/artificial-intelligence-and-data-science

## Band 201-300: Kakatiya Institute of Technology & Science (check)
Official site: https://www.kitsw.ac.in

- Heads page is undated; two heads (EC&I, CSE AIML) differ from the 2025-26 mandatory disclosure, confirm which is current.
- Electronics Communication and Instrumentation Engineering: The 2025-26 mandatory disclosure names Prof. K. Sivani as HoD of EIE; the heads page (undated) names Dr. M.Raghuram.
- Computer Science & Engineering(Artificial Intelligence & Machine Learning): The 2025-26 mandatory disclosure names Prof. S. Narasimha Reddy as HoD of CSE (AIML); the heads page names Dr. Jothi Prabha Appadurai.
- Pages used: https://www.kitsw.ac.in/contact_us/Head_of_the_dept.html

## Band 201-300: Kalaignar Karunanidhi Institute of Technology (gaps)
Official site: https://kitcbe.com

- No head email for 5 of 16: Agricultural Engineering, Artificial Intelligence & Data Science, CSE (Artificial Intelligence & Machine Learning), CSE (Cyber Security), Electronics Engineering (VLSI Design and Technology).
- Most HOD emails are personal webmail from the mandatory disclosure; ECE head conflicts within the PDF; no heads for AI&DS, AIML, Cyber Security, VLSI.
- Aeronautical Engineering: Gmail address, not on the college domain (looks like a department mailbox).
- Agricultural Engineering: Named PROF. & HoD in the faculty list; only email tied to him is the exam-controller address.
- Biomedical Engineering: Personal webmail address, not on the college domain. Also, the PDF splits it across a line ('jayasheelamoses @gmail.com').
- Biotechnology; Computer Science & Engineering; MCA; Science And Humanities: Personal webmail address, not on the college domain.
- Computer Science & Business Systems: Address is the placement cell mailbox, not clearly the head's own.
- Electronics & Communication Engineering: Personal webmail address, not on the college domain. The same PDF elsewhere names Dr. M. Jayasheela and Dr. R. Gowri Shankar for ECE.
- Electrical & Electronics Engineering: Personal webmail address, not on the college domain. rmyl@gmail.com also appears elsewhere in the PDF.
- Mechanical Engineering: Personal webmail address, not on the college domain. The PDF splits it as 'maniraj_j@rediffmail .com'.
- MBA: Personal webmail address, not on the college domain. The PDF splits it as 'bharathikitmba@ gmail.com'.
- Pages used: https://www.kitcbe.com/assets/img/mandatory-disclosure.pdf

## Band 201-300: Karpagam College of Engineering (gaps)
Official site: https://kce.ac.in

- No head email for 12 of 12: Department of Civil Engineering, Department of Computer Science and Engineering, Department of Computer Science and Engineering (Cyber Security), Department of Electronics and Communication Engineering, Department of Electrical and Electronics Engineering, Department of Electronics Engineering (VLSI Design and Technology), Department of Mechanical Engineering, Department of Artificial Intelligence and Data Science, Department of Information Technology, Department of MBA, Department of MCA, Department of Science and Humanities.
- No HOD emails published; heads named only for ECE and VLSI. Faculty page is images only.
- Pages used: https://kce.ac.in/department-of-electronics-and-communication-engineering , https://kce.ac.in/department-of-electronics-engineering-vlsi-design-and-technology

## Band 101-150: Karunya University (gaps)
Official site: https://www.karunya.edu

- No head email for 2 of 14: Physical Sciences, Digital Sciences.
- ECE page names two heads (Nesasudha caption vs Jude Hemanth bio); Physical and Digital Sciences heads not checked.
- Division of Computer Science and Engineering; Electrical and Electronics Engineering; Aerospace Engineering; Bio-Technology; Data Science and Cyber Security; Artificial Intelligence and Machine Learning: Email decoded from Cloudflare email protection on the head's entry.
- Civil Engineering: Listed as Associate Professor & HOD & Chief Engineer; Email decoded from Cloudflare email protection on the head's entry.
- Electronics and Communication Engineering: Dr. D. Jude Hemanth's bio on the same page also calls him Head of ECE; Email decoded from Cloudflare email protection on the head's entry.
- Robotics Engineering: Personal address rajalakshmy@karunya.edu also listed; Email decoded from Cloudflare email protection on the head's entry.
- Mechanical Engineering: Caption says Associate Professor & HOD while bio says Professor; Email decoded from Cloudflare email protection on the head's entry.
- Biomedical Engineering: Head (Officiating); read in browser where the email is a plain mailto link.
- Food Processing Technology: Listed as Director, CFST & Head of the Division; Email decoded from Cloudflare email protection on the head's entry.
- Physical Sciences; Digital Sciences: Division faculty page not read in this pass (page budget).
- Pages used: https://karunya.edu/aerospace/faculty , https://karunya.edu/ai/faculty , https://karunya.edu/biotechnology/faculty

## Band 101-150: Kongu Engineering College (missing)
Official site: https://www.kongu.ac.in

- Nothing could be read: page_empty_or_js_only.
- Site is JavaScript-only and behind a verification page; HOD list needs a manual browser visit.

## Band 151-200: Kumaraguru College of Technology (gaps)
Official site: https://www.kct.ac.in

- No head email for 4 of 21: MCA - Masters in Computer Applications, MBA, SFS - Chemistry, SFS - English.
- CSE: hod.cse@ may belong to a previous head; several heads listed as Head Incharge or Associate Head.
- Mechatronics Engineering; Information Technology; Electrical and Electronics Engineering: Email is hidden by Cloudflare on the page; decoded from the page's email-protection link.
- Computer Science and Engineering: Email is hidden by Cloudflare on the page; decoded from the page's email-protection link. Retry: the browser page shows Dr. E A. Vimal as Associate Professor & Head Incharge with card email vimal.ea.cse@kct.ac.in; a BoS list from Dec 2024 pairs hod.cse@kct.ac.in with Dr. Divya Vadlamudi (HoD CSE & IT), so the mailbox may predate the current head.
- Electronics and Communication Engineering: Email is hidden by Cloudflare on the page; decoded from the page's email-protection link. Her profile block links a second address, bharathi.m.ece@kct.ac.in.
- Civil Engineering (M.E. Construction Management): Email is her faculty-card address on the page where she is shown as Professor & HoD; no hod.* address was shown.
- Mechanical Engineering: Email read from a Cloudflare-protected link in the Head of the Department section (decoded). Faculty card shows samuelratnakumar.ps.mec@kct.ac.in.
- Aeronautical Engineering; Automobile Engineering; Electronics & Instrumentation Engineering; Textile Technology; Fashion Technology; Biotechnology: Email read from a Cloudflare-protected link in the Head of the Department section (decoded).
- Artificial Intelligence and Data Science: Email read from a Cloudflare-protected link in the Head of the Department section (decoded). Listed as Head Incharge.
- SFS - Mathematics: Faculty-card email of the person listed as Associate Professor & Head; not a hod.* mailbox.
- SFS - Physics: Faculty-card email; the initial in the address (r) differs from the name initial (E).
- School of Foundational Sciences: Page heads the HoD section "Mr. S. Sivakumar" while the HOD desk says "Dr. S. Sivakumar, Associate Professor & Associate Head"; email decoded from a Cloudflare link.
- Pages used: https://kct.ac.in/?p=216 , https://kct.ac.in/?p=227 , https://kct.ac.in/?p=230

## Band 201-300: LNM Institute of Information Technology (gaps)
Official site: https://lnmiit.ac.in

- No head email for 5 of 8: Communication and Computer Engineering (CCE), Mechanical-Mechatronics Engineering (MME), Artificial Intelligence and Data Science, Mathematics, Humanities and Social Sciences.
- HOD emails missing for CCE, MME, AI&DS, Mathematics, HSS; HSS head conflicts between pages.
- Electronics & Communication Engineering: hodece@ is the department contact under 'Head of Department' postal address; head's name is from the Academic Council page (her own listed address is kusum@lnmiit.ac.in).
- Communication and Computer Engineering (CCE): Name only, from the Academic Council list (HoD, CCE); department page not read.
- Humanities and Social Sciences: Academic Council page names Dr. Rajbala Singh as HoD, HSS, but the HSS department directory lists Dr Surinder Singh Nehra as Assistant Professor & HOD.
- Pages used: https://lnmiit.ac.in/academic-council/ , https://lnmiit.ac.in/department/ai-ds/people/ , https://lnmiit.ac.in/department/cse/

## Band 201-300: Lakshmi Narain College of Technology (gaps)
Official site: https://lnct.ac.in

- No head email for 11 of 11: Civil Engineering, Electrical and Electronics Engineering, Mechanical Engineering, Electrical Engineering, Electronics and Communication Engineering, Computer Science Engineering, Information Technology, Department of Humanities, Department of Engineering Physics, Department of Engineering Chemistry, Department of Engineering Mathematics.
- No HOD names or emails readable; the 'Head of Department' tabs on department pages likely need a browser.

## Band 201-300: M. Kumarasamy College of Engineering (gaps)
Official site: https://mkce.ac.in

- No head email for 13 of 13: AI and Data Science, AI and Machine Learning, Civil Engineering, Computer Science and Business Systems, Computer Science and Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Electronics Engineering (VLSI), Information Technology, Mechanical Engineering, Freshmen Engineering, MBA, MCA.
- No HOD emails published; names only. No heads named for AI&ML and VLSI.
- AI and Data Science: Listed as 'HoD / AI' in the mandatory disclosure.
- Pages used: https://mkce.ac.in/CSE , https://mkce.ac.in/ECE , https://mkce.ac.in/files/MKCE__MD.pdf

## Band 201-300: MIT Art, Design and Technology University, Pune (gaps)
Official site: https://mituniversity.ac.in

- No head email for 12 of 12: Mechanical Engineering, Civil Engineering, Electronics and Communications Engineering, Aerospace Engineering, Applied Sciences Department (School of Engineering and Sciences), CSE - Core (MIT School of Computing), CSE - Cloud Computing, CSE - Cyber Security & Forensics, CSE - Artificial Intelligence & Analytics, CSE - First Year & PG, Information Technology, Electronics & Electrical Engineering.
- No HOD emails published; names only. School of AI and Applied Sciences heads not covered.
- Pages used: https://mituniversity.ac.in/academics/faculty/faculty-of-engineering/MIT-School-of-Engineering-and-Sciences/aerospace-engineering-department/ , https://mituniversity.ac.in/academics/faculty/faculty-of-engineering/MIT-School-of-Engineering-and-Sciences/civil-engineering-department/ , https://mituniversity.ac.in/academics/faculty/faculty-of-engineering/MIT-School-of-Engineering-and-Sciences/electronics-and-communications-engineering-department/

## Band 101-150: MIT World Peace University (gaps)
Official site: https://mitwpu.edu.in

- No head email for 1 of 1: Department of Civil Engineering.
- Head-of-school pages on *.mitwpu.edu.in subdomains (civil, mechanical, computer, petroleum, ECE) were unreachable and should be checked by hand.

## Band 201-300: MITS DEEMED TO BE UNIVERSITY (gaps)
Official site: https://mits.ac.in

- No head email for 13 of 14: Civil, EEE, Mechanical, ECE, CSE (Artificial Intelligence), CSE (Data Science), CSE (Cyber Security), CSE (AI and ML), Computer Applications, Mathematics, Physics, Chemistry, English & Foreign Languages.
- Open the other 13 head profiles (links in notes) in a browser to read their emails; likely <dept>hod@mits.ac.in but not verified.
- Civil; Mechanical; ECE; CSE (Artificial Intelligence); CSE (Data Science); CSE (Cyber Security); CSE (AI and ML); Computer Applications; Chemistry: Email on profile pages is hidden by Cloudflare email protection, so it could not be read.
- EEE: DTBU Faculty List 2025-26 names a different head (Dr. A. V. Pavan Kumar). Email on profile pages is hidden by Cloudflare email protection, so it could not be read.
- CSE: Generic HOD address shown on her profile (Designation: Professor & Head).
- Mathematics: Head (I/c). Email on profile pages is hidden by Cloudflare email protection, so it could not be read.
- Physics: Head (I/c); DTBU Faculty List 2025-26 names a different head (Dr. M. Chandra Sekhar). Email on profile pages is hidden by Cloudflare email protection, so it could not be read.
- English & Foreign Languages: Head (I/c); DTBU Faculty List 2025-26 names a different head (Dr. Aju Aravind). Email on profile pages is hidden by Cloudflare email protection, so it could not be read.
- Pages used: https://mits.ac.in/departmentheads , https://mits.ac.in/facultyprofile/140

## Band 201-300: MLR Institute of Technology (gaps)
Official site: https://mlrit.ac.in

- No head email for 9 of 9: Computer Science and Engineering, CSE (AI&ML), CSE - Data Science, Electronics & Communication, Electrical & Electronics, Mechanical Engineering, Aeronautical Engineering, Information Technology, Mathematics.
- No HOD emails published; names only (CSE page and AICTE disclosure dated 02/01/2026). Heads of EEE, MECH, AERO, CSE-DS not confirmed.
- Computer Science and Engineering: Department page names two heads, one per wing.
- CSE (AI&ML): Name from AICTE mandatory disclosure dated 02/01/2026, not from the department page.
- Electronics & Communication; Information Technology; Mathematics: Name from AICTE mandatory disclosure dated 02/01/2026.
- Aeronautical Engineering: Named HOD Aeronautical in the Governing Board table but listed under MECH in the faculty table of the same 2026 document.
- Pages used: https://files.mlrit.ac.in/uploads/AICTE_Mandatory_Disclosure-2025-26_FINAL.pdf , https://mlrit.ac.in/departments/cse

## Band 201-300: Maharaja Sayajirao University of Baroda (check)
Official site: https://msubaroda.ac.in

- Department of Textile Chemistry: Listed as In-charge Head of Department.
- Water Resources Engineering and Management Institute (WREMI): Head is titled Director, not HOD.
- Pages used: https://msubaroda.ac.in/academics/FTE/HeadsoftheDepartments

## Band 201-300: Maharshi Dayanand University (gaps)
Official site: https://mdu.ac.in

- No head email for 7 of 8: Civil Engineering, Computer Science & Engineering, Mechanical Engineering, Electronics & Communication Engineering, Electrical Engineering, Biotechnology Engineering, Applied Sciences.
- No HOD names or emails on the UIET department pages (head block empty); only the Dean of UIET is published.
- University Institute of Engineering and Technology (UIET) - Dean's office: This is the Dean of the engineering faculty, not a department head; email uses the older mdurohtak.ac.in domain.
- Pages used: https://mdu.ac.in/ASPX/Officers.aspx?Dean=17

## Band 201-300: Maharshi Karve Stree Shikshan Samstha's Cummins College of Engineering for Women (check)
Official site: https://cumminscollege.org

- Contact-us HOD table and department pages disagree on the head for CE, E&TC, IT, I&C and BSH; confirm which is current.
- Computer Engineering: Contact-us page names Prof. Dr. Sunita Jahirabadkar as HOD Computer Engineering; department page names Dr. Sandhya Arora.
- Electronics & Telecommunication: Contact-us page names Prof. Dr. Sharada Ohatkar as HOD; department page names Dr. Ashwini M. Deshpande.
- Information Technology: Contact-us page names Prof. Dr. Anagha Kulkarni as HOD; department page names Dr. Makarand Velankar (HOD-IT).
- Instrumentation & Control: Page gives two addresses 'hodinstru@cumminscollege.in/vaishali.upadhye@cumminscollege.in'; contact-us page names Prof. Dr. Dipali Ramdasi as HOD.
- Basic Sciences and Humanities (F.Y. B.Tech): Same department page also lists Dr. Madhuri Purandare as HoD Basic Sciences and Humanities in the Board of Studies table; contact-us page also names Purandare. Musale is titled Head of First Year Engineering.
- Pages used: https://cumminscollege.org/academics/departments/computer-engineering/ , https://cumminscollege.org/academics/departments/electronics-and-telecommunication/ , https://cumminscollege.org/academics/departments/information-technology/

## Band 201-300: Mahatama Jyotiba Phule Rohikhand University, Bareilly (check)
Official site: https://mjpru.ac.in

- Applied sciences (Chemistry, Physics, Mathematics) and Pharmacy pages not checked.
- Pages used: https://mjpru.ac.in/DepartmentArtificial_IntelligenceDataScience.aspx , https://mjpru.ac.in/computer_science_information_technology.aspx , https://mjpru.ac.in/dep_of_chemical_eng.aspx

## Band 101-150: Mahindra University (gaps)
Official site: https://www.mahindrauniversity.edu.in

- No head email for 1 of 2: Department of Mechanical and Aerospace Engineering.
- Other Ecole Centrale School of Engineering departments (CSE/AI, Civil, Mathematics, Physics, etc.) not checked.
- Department of Mechanical and Aerospace Engineering: HOD named on department page; his profile shows no email.
- Pages used: https://www.mahindrauniversity.edu.in/department-of-mechanical-engineering/ , https://www.mahindrauniversity.edu.in/faculty/dr-aditya-abburi/

## Band 201-300: Malla Reddy Engineering College (gaps)
Official site: https://mrdu.edu.in

- No head email for 3 of 10: Computer Science (IoT), Cyber Security (CSE-CS), Data Science (CSE-DS).
- Institution is now Malla Reddy (MR) Deemed to be University; two HOD emails are personal Gmail addresses; heads of IoT, Cyber Security and Data Science not checked.
- Computer Science & Engineering (CSE); Electrical & Electronics Engineering: Email is a personal Gmail address, not on the institution's domain.
- Mechanical Engineering; Civil Engineering; Artificial Intelligence & Machine Learning (AIML): Uses the older mrec.ac.in domain.
- Pages used: https://mrdu.edu.in/academics/departments/aiml?tab=hod , https://mrdu.edu.in/academics/departments/civil?tab=hod , https://mrdu.edu.in/academics/departments/cse?tab=hod

## Band 201-300: Malla Reddy Engineering College for Women (Autonomous) (gaps)
Official site: https://mallareddyecw.com

- No head email for 10 of 10: Computer Science and Engineering, CSE - Artificial Intelligence & Machine Learning, CSE - Data Science, CSE - Cyber Security, CSE - Internet of Things, Information Technology, Electronics and Communication Engineering, Electrical and Electronics Engineering, Humanities and Sciences (H & S), Master of Business Administration.
- No HOD emails on the HOD pages checked (names only); HOD pages of the other 8 departments not checked.
- Pages used: https://mallareddyecw.com/Home/CSEHOD , https://mallareddyecw.com/Home/ECEHOD

## Band 201-300: Manav Rachna University (gaps)
Official site: https://manavrachna.edu.in/mru

- No head email for 3 of 3: Department of Computer Science & Technology, Department of Electronics and Communication, Department of Mechanical Engineering.
- No HOD emails published; names only (Quick Contacts gives phones).
- Department of Computer Science & Technology: Same page also lists Dr Chandni Magoo as Associate HOD.
- Pages used: https://manavrachna.edu.in/mru/school-of-engineering/faculty/teaching-faculty , https://rd.manavrachna.edu.in/mru/school-of-engineering/department-of-mechanical-engineering/about-us/hod-message

## Band 201-300: Marwadi University (gaps)
Official site: https://www.marwadiuniversity.ac.in

- No head email for 8 of 8: Mechanical Engineering, Electrical Engineering, Computer Engineering, Civil Engineering, Information Technology, Chemical Engineering, Information & Communication Technology, Automobile Engineering.
- No HOD emails published; only the Mechanical HoD is named. Other heads need manual lookup.
- Electrical Engineering: Page shows an 'HoD, Department of Electrical Engineering' block but the name did not come through in the text read.
- Computer Engineering: Program page read via WebFetch showed 'HoD, Department of Computer Engineering' without a name; the URL now returns Page Not Found in the browser.
- Pages used: https://marwadiuniversity.ac.in/bachelor-of-engineering/mechanical-engineering

## Band 151-200: Maulana Abul Kalam Azad University of Technology (gaps)
Official site: https://makautwb.ac.in

- No head email for 5 of 8: Department of Computer Science & Engineering, Department of Microelectronics and VLSI Technology, Department of Renewable Energy Engineering, Department of Computer Applications, Department of Emerging Technologies.
- HoD emails missing for CSE, Microelectronics & VLSI, Renewable Energy, Computer Applications and Emerging Technologies; IT and Applied Mathematics hod.* emails are unlabelled contact addresses.
- Department of Information Technology: The email is shown in the page header and is not explicitly tied to the named HoD, who is listed as HoD of IT, ET and GI.
- Department of Microelectronics and VLSI Technology: Her row in the faculty table on this page gives her department as Computer Science and Engineering.
- Department of Computer Applications: The IT faculty page lists him as Assistant Professor & HoD under Computer Applications, and also lists Dr. Debasis Giri as HoD (IS, CA).
- Department of Emerging Technologies: Her designation reads 'Associate Professor & HoD (IT, ET, GI)'.
- Department of Applied Mathematics & Statistics: The email is listed under Contact without saying whose it is.
- Pages used: https://it.makautwb.ac.in/faculty.php , https://makautwb.ac.in/page.php?id=353 , https://makautwb.ac.in/page.php?id=413

## Band 101-150: Maulana Azad National Urdu University (check)
Official site: https://manuu.edu.in

- Physics/Chemistry departments (School of Sciences) have no head on the central list; check if they exist.
- Department of Computer Science & Information Technology: Page lists two addresses: pradeep@manuu.edu.in and hod.csit@manuu.edu.in.
- Pages used: https://manuu.edu.in/University/People/HODs

## Band 151-200: Mepco Schlenk Engineering College (gaps)
Official site: https://www.mepcoeng.ac.in

- No head email for 15 of 16: Civil Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Mechanical Engineering, Information Technology, Bio Technology, Artificial Intelligence and Data Science, BioMedical Engineering, School of Architecture, Computer Applications, Management Studies, English, Maths, Physics, Chemistry.
- Read each department faculty list (linked as Faculty from each department page) to get the HOD and email.
- Civil Engineering; Electrical and Electronics Engineering; Electronics and Communication Engineering; Mechanical Engineering; Information Technology; Bio Technology; Artificial Intelligence and Data Science; BioMedical Engineering; School of Architecture; Computer Applications; Management Studies; English; Maths; Physics; Chemistry: Department faculty list not read in this pass.
- Computer Science and Engineering: Personal college address on the faculty-list card marked Sr.Prof.&HOD; no hod.* mailbox shown.
- Pages used: https://www.mepcoeng.ac.in/FacultyList.aspx?deptid=4

## Band 101-150: NIFTEM Kundli (gaps)
Official site: https://www.niftem.ac.in

- No head email for 1 of 5: Interdisciplinary Sciences.
- Food Science and Technology: Published email is a gmail address, not the institute domain.
- Interdisciplinary Sciences: Email shown is the Vice-Chancellor's office address, not a department address.
- Pages used: https://niftem.ac.in/academics/departments/food-science-and-technology , https://www.niftem.ac.in/academics/departments/agricultural-and-environmental-sciences , https://www.niftem.ac.in/academics/departments/food-business-management

## Band 101-150: NIFTEM Thanjavur (check)
Official site: https://www.niftem-t.ac.in

- Department list incomplete (JS menu) and authorities PDF unreadable; confirm remaining departments and whether Food Engineering page is current.
- Food Engineering: Food Process Engineering page lists him as 'Professor, Dean (RC & IR)'; this page may be outdated. Also lists venkat.iicpt@gov.in.
- Food Packaging and System Development: Title is 'Associate Professor and Head Incharge'; also lists anand.iicpt@gov.in.
- Pages used: https://niftem-t.ac.in/food_engineering.php , https://niftem-t.ac.in/food_packing_and_system_development.php , https://niftem-t.ac.in/food_process_engineering.php

## Band 101-150: NIT Agartala (gaps)
Official site: https://www.nita.ac.in

- No head email for 4 of 13: Management, Humanities & Social Sciences, Physics, Chemistry, Mathematics.
- Physics, Chemistry, Mathematics and MHSS faculty lists not checked.
- Pages used: https://www.nita.ac.in/Department/Department_FacultyList.aspx?nDeptID=caaqm , https://www.nita.ac.in/Department/Department_FacultyList.aspx?nDeptID=caaqo , https://www.nita.ac.in/Department/Department_FacultyList.aspx?nDeptID=caaqq

## Band 101-150: NIT Goa (check)
Official site: https://www.nitgoa.ac.in

- CSE and Civil heads conflict between HOD page and department/telephone pages; verify which is current.
- Computer Science and Engineering: People page lists Veena T (veenat@nitgoa.ac.in) as 'Associate Professor & Head' and telephone directory names her HoD.
- Electrical and Electronics Engineering: EEE people page also gives mikkili.suresh@nitgoa.ac.in.
- Civil Engineering: Civil contact page and telephone directory name Dr. Harikumar M. as head.
- Applied Sciences: HOD page lists one head for 'Applied Sciences and Humanities & Social Sciences'.
- Humanities and Social Sciences: Same combined entry as Applied Sciences on HOD page.
- Pages used: https://www.nitgoa.ac.in/administration/hod.html

## Band 101-150: NIT Mizoram (gaps)
Official site: https://nitmz.ac.in

- No head email for 6 of 11: Chemical Science & Technology, Chemistry, Humanities and Social Sciences, Mathematics, Mathematics & Computing, Physics.
- Department page URLs not retained (source given as departments index); six science/HSS departments not checked.
- Electronics and Communication Engineering: Department page also gives personal head email kpuitea.ece@nitmz.ac.in; it was Cloudflare-protected in WebFetch.
- Computer Science and Engineering: Published as hod_cse[at]nitmz.ac.in; head's personal email lenin.cse@nitmz.ac.in also shown.
- Civil Engineering: Personal address shown as head's email; no hod_ce address seen.
- Pages used: https://nitmz.ac.in/departments/

## Band 151-200: NMAM Institute of Technology (gaps)
Official site: https://nitte.edu.in/nmamit/

- No head email for 17 of 19: Artificial Intelligence & Data Science, Artificial Intelligence & Machine Learning, Biotechnology, Civil Engineering, Computer & Communication Engineering, Computer Science & Engineering, Computer Science & Engineering (Cyber Security), Electrical & Electronics Engineering, Electronics Engineering (VLSI Design & Technology), Electronics & Communication (Advanced Communication Technology), Information Science & Engineering, Mechanical Engineering, Robotics & Artificial Intelligence, MCA, Mathematics, Physics, Chemistry.
- No HOD emails on department pages; names come mostly from the undated Board of Studies page and some disagree with department pages or the Mandatory Disclosure (CSE, ECE).
- Computer Science & Engineering: The department page names Dr. Raju K as Professor & Head, but the Board of Studies page (https://nitte.edu.in/board-of-studies.php) names Dr. Jyothi Shetty as Head, CSE.
- Electronics & Communication Engineering: The Mandatory Disclosure (2026-27) names Dr. Veena Devi Shastrimath V as HOD, ECE, while the Board of Studies page names Dr. KV SSSS Sairam.
- Electronics Engineering (VLSI Design & Technology): Listed as I/c Head.
- Humanities: Named as 'Chief warden & Head, Humanities Dept.' in a committee listing, so the email may be given for the warden role.
- Pages used: https://nitte.edu.in/board-of-studies.php , https://nitte.edu.in/nmamit/department-computer-science.php , https://nitte.edu.in/nmamit/img/Mandatory.pdf

## Band 201-300: Narula Institute of Technology (gaps)
Official site: https://www.nit.ac.in

- No head email for 12 of 12: Computer Science and Engineering, Electronics and Communications Engineering, Information Technology, Electrical Engineering, Civil Engineering, Mechanical Engineering, Electronics and Computer Science, Basic Science and Humanities, Computer Science and Technology, Computer Science and Business Systems, Computer Science and Engineering (AI & ML), Computer Science and Engineering (Data Science).
- No HOD emails published; names only. Mechanical and Basic Science & Humanities heads not named on readable pages.
- Computer Science and Engineering: The old CSE microsite (nit.ac.in/cse/HODs%20Message.html, undated) names Mr. Jayanta Pal as HOD; the current department page names Prof. (Dr.) Papri Ghosh, so I recorded the current page.
- Electronics and Communications Engineering: The WebFetch result came from a cached copy dated 2026-09-24.
- Information Technology: The WebFetch result came from a cached copy dated 2026-09-16.
- Civil Engineering; Electronics and Computer Science; Computer Science and Technology; Computer Science and Business Systems; Computer Science and Engineering (AI & ML); Computer Science and Engineering (Data Science): No HOD email; only info@nit.ac.in.
- Mechanical Engineering: Department page has an HOD message block with a photo, but shows no name or email (re-checked).
- Basic Science and Humanities: Page returned only a 'You are being redirected...' stub.
- Pages used: https://www.nit.ac.in/civil-engineering.php , https://www.nit.ac.in/computer-science-business-systems.php , https://www.nit.ac.in/computer-science-engineering-aiml.php

## Band 201-300: National Engineering College (gaps)
Official site: https://nec.edu.in/

- No head email for 2 of 8: Information Technology, Artificial Intelligence And Data science.
- Check Cloudflare-hidden HOD emails in a browser (ECE, Mech, EEE, Civil decoded; IT and AI&DS could not be read); IT page names two different heads.
- Mechanical Engineering: Email decoded from the Cloudflare email-protection link on the page; confirm in a browser. Name is from the faculty table ("Professor and Head"); the contact block says only "The Head of the Department".
- Electronics and Communication Engineering; Electrical and Electronics Engineering: Email decoded from the Cloudflare email-protection link on the page; confirm in a browser.
- Civil Engineering: Email decoded from the Cloudflare email-protection link on the page; confirm in a browser. The page does not name the head.
- Information Technology: Contact block names Dr.K.G Srinivasagan as head but the faculty table lists Dr.R.Muthukkumar as Professor & Head; HOD email is Cloudflare-hidden and could not be read.
- Artificial Intelligence And Data science: No HOD email shown on the page.
- Pages used: https://nec.edu.in/artificial-intelligence-and-data-science-3/ , https://nec.edu.in/department-of-civil/ , https://nec.edu.in/department-of-ece/

## Band 201-300: National Institute of Advanced Manufacturing Technology (gaps)
Official site: https://niamt.ac.in/

- No head email for 6 of 6: Foundry and Forge Technology, Mechanical & Manufacturing Engineering, Materials and Metallurgical Engineering, Applied Sciences and Humanities, Electronics & Computer Engineering, Environmental Engineering.
- Most niamt.ac.in pages refused fetch (robots.txt unreachable); open department and People > Head of Department pages in a browser for names and emails.
- Mechanical & Manufacturing Engineering: Name read from an undated stored copy of the page; no email on the page. Home menu calls it Mechanical Engineering.
- Pages used: https://niamt.ac.in/UserView/UserView.aspx?TypeID=1225

## Band 151-200: National Institute of Engineering (gaps)
Official site: https://www.nie.ac.in

- No head email for 9 of 9: Civil Engineering, Mechanical Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Computer Science and Engineering (and CSE AI&ML), Information Science and Engineering, Physics, Mathematics, Applied Chemistry.
- No HOD emails published; names only. EEE head differs between the governance page and the department page.
- Electrical and Electronics Engineering: The department page names Dr. H Pradeepa as head, while the governance page (https://internal.nie.ac.in/governance) lists Dr. B R Ananthapadmanabha as HOD - Electrical Engg.
- Pages used: https://internal.nie.ac.in/governance , https://nie.ac.in/electrical-electronics-department , https://www.nie.ac.in/cs-department

## Band 101-150: National Institute of Technology Nagaland (check)
Official site: https://www.nitnagaland.ac.in

- ECE and Science & Humanities heads list only gmail.com addresses; confirm official addresses.
- Department of Civil Engineering: HOD page lists two addresses: n.ngullie@nitnagaland.ac.in and hodcivil@nitnagaland.ac.in; designation shown as Assistant Professor.
- Department of Computer Science and Engineering: HOD page also lists a personal address dilwar2k4@yahoo.co.in.
- Department of Electronics and Instrumentation Engineering: Person shown on the department's HOD page with designation Assistant Professor; the page itself does not repeat the word Head.
- Department of Electronics and Communication Engineering: Email is a gmail.com address, not the college domain; the ECE HOD page shows designation Assistant Professor and does not itself use the word Head beyond the page title.
- Department of Mechanical Engineering: Person shown on the department's HOD page (Assistant Professor); page also lists a personal address amit.kumar965@yahoo.com.
- Department of Science and Humanities: Person shown on the department's HOD page as Assistant Professor in Chemistry; email is a gmail.com address, not the college domain.
- Pages used: https://www.nitnagaland.ac.in/index.php/civil-hod , https://www.nitnagaland.ac.in/index.php/cse-hod , https://www.nitnagaland.ac.in/index.php/ece-hod

## Band 151-200: National Institute of Technology Sikkim (check)
Official site: https://nitsikkim.ac.in

- Electrical and Electronics Engineering: The page's Contact Us mailto link shows ece_hod@nitsikkim.ac.in instead.
- Chemistry: Read from a stored copy dated 2026-09-21.
- Humanities and Social Sciences: The Contact Us section shows 'mailhss_hod@nitsikkim.ac.in' with a mailto link to ece_hod@nitsikkim.ac.in; the head's block gives hss_hod@nitsikkim.ac.in.
- Pages used: https://ce.nitsikkim.ac.in/ , https://chemistry.nitsikkim.ac.in/ , https://cse.nitsikkim.ac.in/

## Band 151-200: National Institute of Technology Uttarakhand (gaps)
Official site: https://nituk.ac.in

- No head email for 5 of 9: Electrical Engineering, Electronics Engineering, Physics, Chemistry, Mathematics.
- HOD personal names not published on contact pages; Electrical, Electronics, Physics, Chemistry and Mathematics HOD emails still to find (try department people pages in a browser).
- Civil Engineering: Role-based address listed for 'Head, Department Of Civil Engineering'; no personal name given.
- Computer Science & Engineering; Mechanical Engineering; Humanities and Social Sciences: Role-based address; no personal name given.
- Pages used: https://nituk.ac.in/civil-engineering/contact , https://nituk.ac.in/computer-science-engineering/contact , https://nituk.ac.in/humanities-and-social-science/contact

## Band 201-300: National Institute of Technology, Andhra Pradesh (check)
Official site: https://nitandhra.ac.in

- Science and humanities department heads not covered (central directory failed).
- Computer Science and Engineering: Page also lists a personal address, nageshbhattu@nitandhra.ac.in; designation given as Assistant Professor and Head of the Department.
- Pages used: https://nitandhra.ac.in/dept/chem/contact , https://nitandhra.ac.in/dept/civil/contact , https://nitandhra.ac.in/dept/cse/contact

## Band 101-150: National Institute of Technology, Arunachal Pradesh (gaps)
Official site: https://www.nitap.ac.in

- No head email for 6 of 9: Chemical Engineering, Civil Engineering, Management & Humanities, Basic & Applied Science, Biotechnology, Electrical Engineering.
- Heads of Chemical, Civil, Electrical, Management & Humanities, Basic & Applied Science and Biotechnology not named on the site.
- Electronics & Communication Engineering: Email read from the faculty directory as rendered in the browser (Cloudflare-protected in plain fetches).
- Chemical Engineering; Management & Humanities; Basic & Applied Science; Biotechnology: HOD not named on pages read.
- Mechanical Engineering: Listed as Associate Professor and HoD; email read in the browser (Cloudflare-protected in plain fetches).
- Computer Science & Engineering: Listed as Assistant Professor & Head of the Department; email read in the browser (Cloudflare-protected in plain fetches).
- Civil Engineering: People and BOS tabs name no head (BOS lists Dr. Mainak Mallik first without a role).
- Electrical Engineering: Department appears in the faculty directory (Director is listed under it) but no head is marked.
- Pages used: https://www.nitap.ac.in/faculty/

## Band 151-200: National Institute of Technology, Manipur (gaps)
Official site: https://www.nitmanipur.ac.in

- No head email for 9 of 9: Civil Engineering, Electrical Engineering, Computer Science Engineering, Electronics and Communication Engineering, Mechanical Engineering, Mathematics, Physics, Chemistry, Humanities & Social Sciences.
- No HOD emails found; names only from the Aug 2025 RTI manual. Check new.nitmanipur.ac.in department pages in a browser (fetch refused).
- Civil Engineering; Electrical Engineering; Computer Science Engineering; Electronics and Communication Engineering; Mechanical Engineering; Mathematics; Physics; Chemistry; Humanities & Social Sciences: Head named only in the RTI manual last updated 14.08.2025; no email given.
- Pages used: https://new.nitmanipur.ac.in/sites/default/files/2026-05/RTI-Manual-final.pdf

## Band 151-200: New Horizon College of Engineering (gaps)
Official site: https://newhorizoncollegeofengineering.in

- No head email for 9 of 9: Department of Applied Sciences, Department of Artificial Intelligence and Machine Learning, Department of Computer Science and Engineering Data Science, Department of Computer Science and Engineering, Department of Electrical and Electronics Engineering, Department of Mechanical Engineering, Department of Electronics and Communication Engineering, Master of Computer Applications, Master of Business Administration.
- No HOD emails published; names only. Civil, ISE and other departments not on the heads page may need checking.
- Pages used: https://newhorizoncollegeofengineering.in/key-executives

## Band 101-150: Nirma University (check)
Official site: https://nirmauni.ac.in

- Check which address is correct for Chemical Engineering and Humanities (displayed text and mailto link differ).
- First Year Engineering Programmes: Personal address, not a generic HOD address.
- Chemical Engineering: Displayed text says hod_ch.it@nirmauni.ac.in but the mailto link is hod_chem.it@nirmauni.ac.in.
- Humanities: Displayed text says hod_hsss.it@nirmauni.ac.in but the mailto link is hod_hss.it@nirmauni.ac.in; one may be a typo.
- Pages used: https://technology.nirmauni.ac.in/contact/

## Band 101-150: Nitte Meenakshi Institute of Technology (gaps)
Official site: https://nmit.ac.in

- No head email for 12 of 12: Artificial Intelligence and Data Science, Artificial Intelligence and Machine Learning, Aeronautical Engineering, Civil Engineering, Computer Science and Business Systems, Computer Science Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Electronics Engineering (VLSI), Information Science and Engineering, Mechanical Engineering, Robotics and Artificial Intelligence.
- No HOD emails published; names only for CSE and Mechanical (Mechanical conflicting). Fill other departments' heads by hand.
- Computer Science Engineering: Older page nmit.ac.in/computer-science-engineering.php names Dr. Thippeswamy M. N. and (in 2021-22 committees) Dr. Sarojadevi H. as HoD; no email published.
- Mechanical Engineering: Same page also lists Dr. Ramesh Babu N as Associate Professor & Hod in the faculty section; committee tables name Dr Kapilan N as Professor & Head.
- Pages used: https://nitte.edu.in/nmit/btech-computer-science-engineering.php , https://nitte.edu.in/nmit/btech-mechanical-engineering.php

## Band 101-150: Noida Institute of Engineering and Technology (Pharmacy Institute) (missing)
Official site: https://www.niet.co.in

- Nothing could be read: no_department_list_found.
- Find the NIET Pharmacy Institute's own department/HOD page and fill the pharmacy head by hand.

## Band 151-200: North Eastern Regional Institute of Science and Technology (gaps)
Official site: https://nerist.ac.in

- No head email for 2 of 13: Civil Engineering, Forestry.
- Civil Engineering and Forestry heads have no published email.
- Agricultural Engineering: Email written as 'ab[AT]nerist(dot)ac(dot)in'; page also lists a personal gmail address.
- Computer Science and Engineering: Email written as 'mk[AT]nerist(dot)ac(dot)in' on the page.
- Electrical Engineering: Email written as 'rb[AT]nerist(dot)ac(dot)in'; the page titles the head 'Prof.' but lists the designation as Associate Professor.
- Electronics and Communication Engineering: Email written as 'jb [AT] nerist(dot)ac(dot)in'; page also lists bjoyatri@yahoo.com.
- Food Engineering and Technology: Page also lists a personal gmail address for the head.
- Mechanical Engineering: Email written as 'ssa [AT] nerist(dot)ac(dot)in'; page also lists suta_sama@yahoo.co.in.
- Chemistry: Email written as 'my[AT] nerist(dot)ac(dot)in'; page also lists rediffmail and gmail addresses.
- Humanities and Social Sciences: Email written as 'raju[AT]nerist(dot)ac(dot)in' on the page.
- Mathematics: Email written as 'mmd[AT]nerist(dot)ac(dot)in' on the page.
- Physics: Email written as 'mu[AT]nerist(dot)ac(dot)in' on the page.
- Centre for Management Studies: Email written as 'sch[AT]nerist(dot)ac(dot)in'; page also lists a gmail address.
- Pages used: https://nerist.ac.in/agricultural-engineering-department/faculty/ , https://nerist.ac.in/centre-for-management-studies/faculty/ , https://nerist.ac.in/chemistry/faculty/

## Band 201-300: P.E.S. College of Engineering (gaps)
Official site: https://pesce.ac.in/

- No head email for 18 of 18: Automobile Engineering, Civil Engineering, Computer Science & Engineering, Computer Science & Engineering (AI & ML), Computer Science & Engineering (Data Science), Computer Science & Business System, Electronics & Communication engineering, Electronics and communication (VLSI Design And Technology), Electrical & Electronics engineering, Industrial & Production engineering, Information Science & engineering, Mechanical engineering, Robotics and Artificial Intelligence Engineering, Master of Computer Applications, Master of Bussiness Administration, Mathematics, Physics, Chemistry.
- Not revisited in retry 6 (time); department pages still need opening in a browser for heads and emails.
- Computer Science & Engineering: Page also calls Dr. H P Mohan Kumar "Professor & Head" in a guides table; email Cloudflare-hidden.
- Computer Science & Engineering (Data Science): Page also lists Dr. Anitha M L as Professor and Head of Department in a guides table; email Cloudflare-hidden.
- Electronics & Communication engineering; Mechanical engineering: Email Cloudflare-hidden.
- Electronics and communication (VLSI Design And Technology): Named as "Associate Professor & HoD(VLSI)" on the ECE page; email Cloudflare-hidden.
- Pages used: https://pesce.ac.in/dep-electrionics-communication-engg.php , https://pesce.ac.in/dep-mechanical-engg.php , https://pesce.ac.in/department-computer-science.php

## Band 101-150: PES University (gaps)
Official site: https://www.pes.edu

- No head email for 7 of 7: Computer Science Engineering, Computer Science Engineering (Artificial Intelligence and Machine Learning), Electronics & Communication Engineering, Electrical & Electronics Engineering, Mechatronics Engineering, Biotechnology, Computer Applications.
- No HOD/chairperson emails published; check each department subdomain for its chairperson by hand.
- Computer Science Engineering: No chairperson or head named on the department site or its contact page.
- Computer Applications: Named as Chairperson on her profile page; no email given there.
- Pages used: https://pes.edu/?p=27207

## Band 101-150: PSG Institute of Technology and Applied Research (gaps)
Official site: https://psgitech.ac.in

- No head email for 12 of 12: Civil Engineering, Computer Science and Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Mechanical Engineering, Artificial Intelligence and Data Science, Mathematics, Physics, Chemistry, English, Design, Robotics & Autonomous Systems.
- No HOD emails published; names only.
- Pages used: http://psgitech.ac.in/deans

## Band 201-300: PSNA College of Engineering and Technology (missing)
Official site: https://www.psnacet.edu.in/

- Nothing could be read: fetch_refused.
- Site refused every fetch; open the department Contact Us pages in a browser.

## Band 201-300: Padmashree Dr. D. Y. Patil Vidyapeeth, Mumbai (gaps)
Official site: https://dypatil.edu/

- No head email for 11 of 11: Computer Engineering, Electronics & Telecommunication Engineering, Information Technology, Computer Science and Engineering (AIML), Artificial Intelligence and Data Science, Computer Science & Business Systems, Electronics & Computer Engineering, Electrical & Instrumentation Engineering, Cyber Security (Digital Forensics), Nano Science and Technology, Engineering Sciences.
- No HOD emails published; names only for Computer (older rait.ac.in page) and EXTC; telephone directory page refused fetch.
- Computer Engineering: Name from the older rait.ac.in site (undated); the current dypatil.edu department page names no head.
- Pages used: https://dypatil.edu/schools/electronics-telecommunication-engineering-teaching-faculty , https://rait.ac.in/rait/departments/computer.php

## Band 201-300: Panimalar Engineering College (gaps)
Official site: https://www.panimalar.ac.in/

- No head email for 9 of 10: Electronics and Communication Engineering, Electrical and Electronics Engineering, Mechanical Engineering, Information Technology, Artificial Intelligence and Data Science, Artificial Intelligence and Machine Learning, Civil Engineering, Electronics and Instrumentation Engineering, Science and Humanities.
- HOD emails missing for all but CSE; Civil, EIE and Science & Humanities pages not opened.
- Artificial Intelligence and Data Science: Only the first 100000 characters of the page were read.
- Pages used: https://panimalar.ac.in/btech-artificial-intelligence-data-science.php , https://www.panimalar.ac.in/be-computer-science-and-engineering.php , https://www.panimalar.ac.in/be-electrical-and-electronics-engineering.php

## Band 201-300: Pimpri Chinchwad College of Engineering, Pune (gaps)
Official site: http://www.pccoepune.com

- No head email for 5 of 8: Computer Engineering, Information Technology, CSE (AI & ML), Computer Engineering (Regional Language), First Year Engineering.
- HOD emails missing for Computer, IT and AI&ML; ENTC page gives the HOD address but no name; other departments not opened.
- Information Technology: HOD Desk section shows Pccoeitdept@gmail.com, a department Gmail address not labelled as the head's, so not recorded.
- Mechanical Engineering; Civil Engineering: Domain is pccoepune.org while the site is pccoepune.com.
- Electronics & Telecommunication Engineering: Generic HOD address; the contact page does not name the head and also lists ajit.patil@pccoepune.org unlabelled.
- Pages used: https://aiml.pccoepune.com/aiml-hod , https://civil.pccoepune.com/pages/contact/contact_us.php , https://computer.pccoepune.com/computer-hod

## Band 201-300: Prasad V Potluri Siddhartha Institue of Technology (check)
Official site: https://www.pvpsiddhartha.ac.in/

- Department of Computer Science & Engineering; Department of CIVIL Engineering; Department of Information Technology; Department of Mechanical Engineering; Department of Electrical and Electronics Engineering; Department of Electronics & Communication Engineering; Department of Business Administration; Department of Freshman Engineering: Generic HOD address.
- Pages used: https://www.pvpsiddhartha.ac.in/contact_us_new.html

## Band 201-300: Presidency University, Bengaluru (gaps)
Official site: https://presidencyuniversity.in/

- No head email for 10 of 10: Department of Civil Engineering, Department of Electrical and Electronics Engineering, Department of Electronics and Communication Engineering, Department of Mechanical Engineering, Department of Petroleum Engineering, Department of Physics, Department of Chemistry, Department of Mathematics, Department of Languages, Department of Learning & Development.
- No HOD emails published; names only for Civil, EEE, ECE and Mechanical; other departments not checked.
- Pages used: https://presidencyuniversity.in/school/school-of-engineering/department/department-of-civil-engineering/about-us , https://presidencyuniversity.in/school/school-of-engineering/department/department-of-electrical-electronics-engineering/about-us , https://presidencyuniversity.in/school/school-of-engineering/department/department-of-electronics-and-communication-engineering/about-us

## Band 201-300: Prince Shri Venkateshwara Padmavathy Engineering College (gaps)
Official site: https://psvpec.in

- No head email for 5 of 9: Electrical and Electronics Engineering, Civil Engineering, Science And Humanities, MBA, M.E – Applied Electronics.
- EEE and Civil HOD emails not published; Science & Humanities, MBA and M.E. Applied Electronics pages not checked.
- Civil Engineering: Same page lists him as Assistant Professor in the faculty section while calling him Head of the Department.
- Pages used: https://psvpec.in/b-tech-information-technology , https://psvpec.in/civil-engineering , https://psvpec.in/computer-science-and-engineering

## Band 201-300: Puducherry Technological University (gaps)
Official site: https://ptuniv.edu.in

- No head email for 14 of 14: Civil Engineering, Mechanical Engineering, Electronics and Communication Engineering, Computer Science and Engineering, Electrical and Electronics Engineering, Electronics and Instrumentation Engineering, Chemical Engineering, Information Technology, Mechatronics, Mathematics, Physics, Chemistry, MBA, Humanities and Social Science.
- Main site needs a browser (JS-only); HOD emails not found; names are from a Nov 2024 document and were summarised, so spellings should be checked.
- Civil Engineering; Mechanical Engineering; Electronics and Communication Engineering; Computer Science and Engineering; Electrical and Electronics Engineering; Electronics and Instrumentation Engineering; Chemical Engineering; Information Technology; Mathematics; Physics; Chemistry; MBA; Humanities and Social Science: Source dated Nov 2024.
- Mechatronics: Listed as Professor and Coordinator, not Head; source dated Nov 2024.
- Pages used: https://cms.ptuniv.edu.in/file_contents/AICTE_PTU_MDC_24_Nov_2024.pdf

## Band 101-150: Punjab Engineering College (check)
Official site: https://pec.ac.in

- Aerospace Engineering: Written as 'headaer*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Physics: Written as 'headphysics*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Chemistry: Written as 'headchemistry*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Mathematics: Written as 'headmaths*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Civil Engineering: Written as 'headcivil*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Computer Science & Engineering: Written as 'headcse*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Electrical Engineering: Written as 'headelec*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Electronics Communication Engineering: Written as 'headec*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Mechanical Engineering: Written as 'headmech*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Metallurgical & Materials Engineering: Written as 'headmett*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Production & Industrial Engineering: Written as 'headprod*[at]pec.edu.in' (converted); generic head address on pec.edu.in while the site is pec.ac.in.
- Pages used: https://pec.ac.in/node/5668

## Band 201-300: QIS College of Engineering and Technology (gaps)
Official site: https://qiscet.edu.in

- No head email for 16 of 19: COMPUTER SCIENCE AND ENGINEERING, COMPUTER SCIENCE AND ENGINEERING(DATA SCIENCE), QUANTUM COMPUTING (QC), COMPUTER SCIENCE AND ENGINEERING AND BUSINESS SYSTEMS, ARTIFICIAL INTELLIGENCE, ARTIFICIAL INTELLIGENCE & DATA SCIENCE, CSE ARTIFICIAL INTELLIGENCE & MACHINE LEARNING, CSE INTERNET OF THINGS & CYBER SECURITY INCLUDING BLOCKCHAIN TECHNOLOGY, COMPUTER SCIENCE & INFORMATION TECHNOLOGY, ELECTRICAL AND ELECTRONICS ENGINEERING, CIVIL ENGINEERING, MECHANICAL ENGINEERING, BASIC SCIENCE AND HUMANITIES, MASTER OF COMPUTER APPLICATIONS, MASTER OF BUSINESS ADMINISTRATION, BACHELOR OF COMPUTER APPLICATION.
- HODs for 16 departments not found; department menus/HOD links need a browser to follow.
- ELECTRONICS ENGINEERING (VLSI Design and Technology): The ECE HOD page with info=VLSI shows the ECE head instead, so the two official pages differ.
- Pages used: https://qiscet.edu.in/qiscet/DEPARTMENTS_ece_hod.php?info=ECE , https://qiscet.edu.in/qiscet/DEPARTMENTS_eevt_hod.php , https://qiscet.edu.in/qiscet/DEPARTMENTS_it_hod.php

## Band 201-300: R. M. K. College of Engineering and Technology (gaps)
Official site: https://www.rmkcet.ac.in

- No head email for 5 of 7: Computer Science and Engineering, Artificial Intelligence and Data Science, Computer Science and Engineering (Cyber Security), Electronics Engineering (VLSI Design and Technology), Science and Humanities.
- HOD emails missing for CSE, AI&DS, CSE(CS), VLSI and S&H; heads named in a 2024 document; current department pages show blank HOD fields.
- Electronics and Communication Engineering: Source dated 2024; the current ECE page leaves the head's name and email blank.
- Mechanical Engineering: Source dated 2024; the same document shows zero intake for Mechanical.
- Artificial Intelligence and Data Science; Computer Science and Engineering (Cyber Security); Science and Humanities: Source dated 2024.
- Electronics Engineering (VLSI Design and Technology): Source dated 2024; also written as Subadra Murugan in the same document.
- Pages used: https://www.rmkcet.ac.in/cse-hod.php , https://www.rmkcet.ac.in/docs/MANDATORY%20DISCLOSURE%202024.pdf

## Band 201-300: R.M.D Engineering College (check)
Official site: https://rmd.ac.in

- Department menu not readable; EEE, EIE, Mechanical, AI&DS and other departments' HOD pages not found and need a browser.
- Department of Computer Science and Engineering: Page also gives a personal Gmail address for the head.
- Department of Electronics and Communication Engineering; Department of Information Technology: Page also gives a personal Yahoo address for the head.
- Pages used: https://rmd.ac.in/dept/aiml/hod.html , https://rmd.ac.in/dept/csbs/hod.html , https://rmd.ac.in/dept/cse/hod.html

## Band 101-150: R.V. College of Engineering (check)
Official site: https://rvce.edu.in

- Heads come from an undated PDF; confirm they are current (the college also has a newer rvce.ac.in site).
- Aerospace Engineering: Undated PDF; it also lists the personal address supreethr@rvce.edu.in.
- Artificial Intelligence & Machine Learning: Undated PDF; it also lists the personal address bsbabu@rvce.edu.in.
- Biotechnology: Undated PDF; it also lists the personal address nagashreenrao@rvce.edu.in.
- Chemical Engineering: Undated PDF; it also lists the personal address jagadishhpatil@rvce.edu.in.
- Civil Engineering: Undated PDF; it also lists the personal address anjaneyappa@rvce.edu.in.
- Computer Science & Engineering: Undated PDF; it also lists the personal address shantharangaswamy@rvce.edu.in.
- Electrical Engineering: Undated PDF; it also lists the personal address srivanisg@rvce.edu.in.
- Electronics & Communication Engineering: Undated PDF; it also lists the personal address ravisharadhya@rvce.edu.in.
- Electronics & Instrumentation Engineering: Undated PDF; it also lists the personal address renumadhavi@rvce.edu.in. The generic address hod.it looks unusual for Electronics & Instrumentation.
- Electronics & Telecommunication Engineering: Undated PDF; it also lists the personal address nagamanik@rvce.edu.in.
- Industrial Engineering & Management: Undated PDF; it also lists the personal address rajeswararao@rvce.edu.in.
- Information Science & Engineering: Undated PDF; it also lists the personal address mamathags@rvce.edu.in.
- Mechanical Engineering: Undated PDF; it also lists the personal address shanmukhan@rvce.edu.in.
- Master of Computer Applications: Undated PDF; it also lists the personal address jasmineks@rvce.edu.in. Listed as Director, not HoD.
- Physics: Undated PDF; it also lists the personal address shireeshag@rvce.edu.in.
- Mathematics: Undated PDF; it also lists the personal address jayalathag@rvce.edu.in.
- Chemistry: Undated PDF; it also lists the personal address maheshr@rvce.edu.in.
- Pages used: https://www.rvce.edu.in/sites/default/files/List%20of%20Key%20Executives_HoDs_Dean_Associate%20Deans.pdf

## Band 201-300: REVA University (gaps)
Official site: https://www.reva.edu.in

- No head email for 6 of 7: School of Electrical and Electronics Engineering, School of Electronics and Communication Engineering, School of Mechanical Engineering, School of Civil Engineering, School of Design Engineering, Department of Agricultural Engineering.
- Director emails not published for most engineering schools; School of Design Engineering, Agricultural Engineering and School of Computing and IT not checked.
- School of Computer Science and Engineering: Head is titled Director of the school, not HOD.
- School of Electrical and Electronics Engineering: Page names no Director; Dr. Raghu C N is listed as Dean.
- School of Electronics and Communication Engineering: Titled Director.
- School of Mechanical Engineering: Titled Associate Professor & Director.
- School of Civil Engineering: Titled Director & Associate Professor.
- Pages used: https://www.reva.edu.in/school-of-computer-science-and-engineering-overview , https://www.reva.edu.in/school/school-of-civil-engineering , https://www.reva.edu.in/school/school-of-electrical-and-electronics-engineering

## Band 151-200: RMK Engineering College (gaps)
Official site: https://www.rmkec.ac.in

- No head email for 13 of 13: Civil Engineering, Computer Science and Engineering, Computer Science and Engineering (Artificial Intelligence), Computer Science and Engineering and Business Systems, Computer Science and Engineering (AR/VR and Media Design), Electrical and Electronics Engineering, Electronics and Communication Engineering, Electronics and Communication Engineering (Advanced Communication Technology), Electronics and Communication Engineering (VLSI Design and Technology), Information Technology, Mechanical Engineering, Science and Humanities, Master of Business Administration (MBA).
- fetch budget: read the remaining department HOD pages (rmkec.ac.in/2023/<dept>/hod/); none seen so far publish an HOD email.
- Pages used: https://rmkec.ac.in/2023/dep_civil_eng/hod , https://www.rmkec.ac.in/2023/computerscience_eng/hod/

## Band 201-300: Rabindranath Tagore University, Bhopal (gaps)
Official site: https://rntu.ac.in

- No head email for 5 of 5: Department of Computer Science & Engineering, Department of Electrical & Electronics Engineering, Department of Electronics and Communication Engineering, Department of Civil Engineering, Department of Mechanical Engineering.
- No HOD names or emails published on department pages; only the Dean of Engineering is listed.

## Band 101-150: Rajalakshmi Engineering College (gaps)
Official site: https://www.rajalakshmi.org

- No head email for 1 of 1: Computer Science and Engineering.
- Only CSE covered; read each dept-*-faculty.php page for the other departments' heads. No HOD emails seen.
- Computer Science and Engineering: No email given for the head on the faculty page.
- Pages used: https://rajalakshmi.org/dept-cse-faculty.php

## Band 201-300: Rajalakshmi Institute of Technology (missing)
Official site: https://ritchennai.edu.in

- Nothing could be read: page_empty_or_js_only.
- Site is JavaScript-only; needs a browser to read departments and HODs.

## Band 201-300: Rajeev Gandhi Memorial College of Engineering & Technology (gaps)
Official site: https://rgmcet.edu.in

- No head email for 14 of 15: Electrical & Electronics Engineering, Mechanical Engineering, Electronics & Communication Engineering, Computer Science & Engineering, Computer Science & Engineering (Data Science), Computer Science & Engineering & Business Systems, Computer Science & Engineering (AI & ML), Computer Science & Engineering (Cyber Security), Master of Computer Applications, Management Studies, Mathematics, Physics, Chemistry, English.
- HOD emails not clearly published; department 'Contact Us' addresses (hcse@, hece@, heee@, hme@) need a person to confirm they belong to the head; most departments not checked.
- Civil Engineering: Email is a personal Gmail address, not on the college domain, though listed under 'Contact Us - HOD'.
- Electrical & Electronics Engineering: Page names no head; 'Contact Us' shows heee@rgmcet.edu.in without an HOD label.
- Mechanical Engineering: 'Contact Us' shows hme@rgmcet.edu.in without an HOD label; name also spelled Tirupathi on the page.
- Electronics & Communication Engineering: 'Contact Us' shows hece@rgmcet.edu.in without an HOD label.
- Computer Science & Engineering: Page names no head; 'Contact Us' shows hcse@rgmcet.edu.in without an HOD label.
- Pages used: https://rgmcet.edu.in/department-of-ce , https://rgmcet.edu.in/department-of-ece , https://rgmcet.edu.in/department-of-me

## Band 151-200: Ramdeobaba University (gaps)
Official site: https://rbunagpur.in

- No head email for 11 of 12: Department of Computer Science and Engineering, Department of Computer Science and Applications, Department of Electronics Engineering, Department of Electrical Engineering, Department of Electronics and Communication Engineering, Department of Mechanical Engineering, Department of Civil Engineering, Department of Chemistry, Department of Humanities, Department of Mathematics, Department of Physics.
- fetch budget: check each department page for its head; faculty lists are on rbufaculty.com (separate domain, not used).
- Department of Computer Science and Engineering: Page names no single head; it lists six Associate Heads (Dr. Preeti Voditel, Dr. Aarti Karandikar, Dr. Rashmi Welekar, Dr. Pravin Sonsare, Dr. Abhijeet Raipurkar, Dr. Khushboo Khurana) with hodcse1 to hodcse6@rbunagpur.in.
- Department of Information Technology and Security: Email domain rknec.edu differs from rbunagpur.in, and this older-style page is not linked from the current department menu.
- Pages used: https://rbunagpur.in/Departments/IT/people.aspx?d=2

## Band 201-300: Rathinam Technical Campus (gaps)
Official site: https://rathinamtechnicalcampus.com

- No head email for 11 of 11: CSE, S&H, MBA, MCA, Mechanical Engineering, Agricultural Engineering, Information Technology, Artificial Intelligence & Data Science, Electronics & Communication Engineering, Biomedical Engineering, Biotech Engineering.
- No HOD emails published; names only, partly from a 2023 document; department pages could not be found.
- Mechanical Engineering; Agricultural Engineering: Source dated 2023.
- Pages used: https://rathinamtechnicalcampus.com/anti-ragging-cell/ , https://rathinamtechnicalcampus.com/wp-content/uploads/2023/07/BOS-All-Dept.-Boards-N_compressed.pdf

## Band 201-300: SNS College of Technology (gaps)
Official site: http://snsct.org

- No head email for 11 of 22: aerospace engineering, ARTIFICIAL INTELLIGENCE AND DATA SCIENCE, COMPUTER APPLICATIONS, COMPUTER SCIENCE AND DESIGN, COMPUTER SCIENCE AND TECHNOLOGY, COMPUTER SCIENCE AND ENGINEERING(INTERNET OF THINGS AND CYBER SECURITY INCLUDING BLOCK CHAIN TECHNOLOGY), food technology, MECHANICAL AND MECHATRONICS (ADDITIVE MANUFACTURING), MECHATRONICS ENGINEERING, SCIENCE & HUMANITIES, MBA PROGRAMMES.
- Fill heads for Aerospace, AI&DS, Computer Applications, CS&Design, CS&Technology, CSE(IoT), Food Technology, Mechatronics, Additive Manufacturing, Science & Humanities and MBA from their faculty-profile pages.
- aerospace engineering: Faculty profile page (courses_ae_facultyprofile32) has an unsigned HOD message and names no head.
- Agricultural Engineering: Email is the head's personal address, not a generic HoD address; page title wrongly says computer science and engineering.
- ARTIFICIAL INTELLIGENCE & MACHINE LEARNING: The AIML head's listed address is hod.it@snsct.org, which looks like the IT department's address.
- ARTIFICIAL INTELLIGENCE AND DATA SCIENCE: Department page has no Faculty Profile link and names no head.
- BIO-MEDICAL ENGINEERING: Page title wrongly says computer science and engineering.
- INFORMATION TECHNOLOGY: Listed as 'Professor & Head (dean cse & IT)'; the address is the dean's, not an HoD address.
- MECHANICAL ENGINEERING: Page gives the role as 'hod - Academics / MECH', and its title wrongly says computer science and engineering.
- SCIENCE & HUMANITIES: Faculty page names no overall HoD; it lists Dr. A. VISWANATHAN as Professor & Dean (dean.sh@snsct.org), not as head.
- Chemistry (Science & Humanities): Listed as 'Professor & Head' in the Chemistry section of the Science & Humanities faculty page.
- Pages used: https://snsct.org/courses_ae_facultyprofile103/ , https://snsct.org/courses_ae_facultyprofile112 , https://snsct.org/courses_ae_facultyprofile253/

## Band 101-150: SVKM's Narsee Monjee Institute of Management Studies (check)
Official site: https://www.nmims.edu

- Check the Computer Engineering and Data Science emails, because the email links point to other addresses; other NMIMS campuses were not covered.
- Computer Engineering: The page shows dhirendra.mishra@nmims.edu but the email link behind it goes to a different person's address (nishita.parekh@nmims.edu).
- Data Science: The page shows siba.panda@nmims.edu but the email link behind it goes to a different person's address (sarada.Samantaray@nmims.edu).
- Master of Computer Application: Listed as a section head, not a head of department.
- Pages used: https://engineering.nmims.edu/about-mpstme/administration

## Band 201-300: Saveetha Engineering College (gaps)
Official site: https://saveetha.ac.in/

- No head email for 11 of 17: Agricultural Engineering, Artificial Intelligence & Data Science, Artificial Intelligence & Machine Learning, Bio Medical Engineering, Chemical Engineering, Civil Engineering, Computer Science and Engineering (Cyber Security), Computer Science and Engineering (Internet of Things), Electrical & Electronics Engineering, Medical Electronics, Master of Business Administration.
- Faculty pages give head names only; fill emails for EEE, AI&DS, AI&ML, Civil, Biomedical, Chemical, and heads for Agricultural, Medical Electronics, CSE (Cyber Security), CSE (IoT) and MBA.
- Agricultural Engineering; Medical Electronics: Faculty page lists no head.
- Artificial Intelligence & Data Science: Listed as Professor & Head and Associate Dean; no email on the faculty page.
- Artificial Intelligence & Machine Learning; Bio Medical Engineering; Civil Engineering: No email on the faculty page.
- Chemical Engineering: Listed as 'Associate Professor & HOD (I/C)'; no email on the faculty page.
- Computer Science and Engineering: Named as 'HOD/CSE' in the anti-ragging committee list of the mandatory disclosure, not on a department page; personal address.
- Electronics & Communication Engineering: Email from the anti-ragging committee list; the ECE faculty page also names Dr. Srigitha S Nath as Professor and Head but shows no email.
- Electronics & Instrumentation Engineering: The same PDF spells the address differently elsewhere ('merlineinmbamalar@saveetha.ac.in'), so one is a typo.
- Information Technology: Named as 'HOD/IT' in the anti-ragging squad list, not on a department page.
- Science and Humanities: Named as 'HOD/S&H' in the anti-ragging squad list; the same PDF also lists 'Dr. K Ruth Isabels' as 'HOD/ Maths' (ruthisabels@saveetha.ac.in).
- Master of Business Administration: Faculty page lists Dr. G. Ramasundaram as Professor and Dean, not as head.
- Pages used: https://saveetha.ac.in/artificial-intelligence-data-science/faculty-aids/ , https://saveetha.ac.in/artificial-intelligence-machine-learning/faculty-aiml/ , https://saveetha.ac.in/bio-medical-engineering/faculty-bio-medical-engineering/

## Band 101-150: Sharda University (gaps)
Official site: https://www.sharda.ac.in

- No head email for 4 of 5: Computer Science & Applications (CSA), Electrical Electronics and Communication Engineering, Mechanical Engineering, Biotechnology.
- Only one HOD email is published. CSA, EECE and Mechanical heads come from dated notices (2022 to 2024) and Mechanical looks superseded.
- Computer Science & Applications (CSA): The only source is an appointment notice dated 05 Nov 2024.
- Electrical Electronics and Communication Engineering: The only source is an appointment notice dated 30 Sep 2023. A search result title also names Prof. Dr. Madhukar M Deshmukh as officiating HOD of EECE; that page was not read.
- Mechanical Engineering: The office order is dated 09 May 2022. The same page lists a 17 Aug 2026 notice extending the term of a different Mechanical HoD, so this name is probably out of date.
- Biotechnology: Named on the school page; no HOD found.
- Pages used: https://www.sharda.ac.in/faculty/details/sudeep-varshney , https://www.sharda.ac.in/happenings/appointment-of-dr-rajneesh-kumar-singh-as-hod-of-computer-science--applications-csa-of-sharda-school-of-engineering--technology-sset , https://www.sharda.ac.in/happenings/appointment-of-hod--electrical-electronics-and-communication-engineering--of-sset---prof-dr-pratima-walde

## Band 101-150: Shoolini University of Biotechnology and Management Sciences (gaps)
Official site: https://shooliniuniversity.com

- No head email for 5 of 5: School of Core Engineering, Yogananda School of AI, Computers & Data Science, School of Physics and Materials Science, School of Biological and Environmental Sciences, School of Advanced Chemical Sciences.
- No HOD or head-of-school names or emails are published; all heads need to be filled in by hand.

## Band 151-200: Shri Mata Vaishno Devi University (gaps)
Official site: https://smvdu.ac.in

- No head email for 5 of 10: School of Energy Management, School of Architecture & Landscape Design, School of Physics, School of Mathematics, School of Biotechnology.
- Energy Management, Architecture, Physics, Mathematics and Biotechnology school pages not read (fetch budget); their heads are named only in the Dec 2024 directory without emails.
- School of Electrical Engineering: Page also lists jhakr@rediffmail.com; the Dec 2024 telephone directory names Dr. Vipan Kakar as Head, SoEE instead.
- School of Computer Science & Engineering: The Dec 2024 telephone directory names Dr. Baij Nath Kaushik as Head, SoCSE instead.
- School of Energy Management: Named as 'I/c Head, SoEM' in the Dec 2024 telephone directory only; no email.
- School of Architecture & Landscape Design: Named as 'I/c Head, SoALD' in the Dec 2024 telephone directory only; no email.
- School of Physics: Named as 'I/c Head, SoP' in the Dec 2024 telephone directory only; no email.
- School of Mathematics: Named as 'I/c Head, SoM' in the Dec 2024 telephone directory only; no email.
- Pages used: https://smvdu.ac.in/academics/faculty-of-engineering/school-of-civil-engineering/ , https://smvdu.ac.in/academics/faculty-of-engineering/school-of-computer-science-engineering/ , https://smvdu.ac.in/academics/faculty-of-engineering/school-of-electrical-engineering

## Band 201-300: Shri Vile Parle Kelavani Mandal's Dwarkadas J. Sanghvi College of Engineering (gaps)
Official site: https://www.djsce.ac.in/

- No head email for 9 of 9: Electronics and Telecommunication Engg, Information Technology, Computer Engineering, Mechanical Engineering, Computer Science and Engineering (Data Science), Artificial Intelligence and Machine Learning, Artificial Intelligence (AI) and Data Science, Computer Science and Engineering (IOT and Cyber Security with Block Chain Technology), Basic Science & Humanities.
- No HOD emails published; heads named for 2 departments only. Department 'Faculty Members' tabs (courses.php pages) should be checked for the other heads.
- Pages used: https://www.djsce.ac.in/courses.php?course_id=4&sr_no=64#view , https://www.djsce.ac.in/ug-computer-engineering

## Band 101-150: Siddaganga Institute of Technology (gaps)
Official site: https://sit.ac.in

- No head email for 16 of 19: Architecture, Artificial Intelligence & Data Science, Biotechnology, Civil Engineering, Computer Science and Engineering, CSE (Artificial Intelligence & Machine Learning), Electronics and Communication Engineering, Electrical and Electronics Engineering, Electronics and Instrumentation Engineering, Electronics & Telecommunication Engineering, Industrial Engineering and Management, Master of Business Administration, Master of Computer Application, Physics, Chemistry, Mathematics.
- No HOD emails on the current department pages; read each department page in a browser for the HOD name (EEE shows Dr. RASHMI) and confirm Chemical, ISE, Chemistry and EIE heads.
- Chemical Engineering: From an undated faculty profile on web.sit.ac.in (Associate Professor and Head, Chemical Engineering); the current sit.ac.in department page was not confirmed.
- Electrical and Electronics Engineering: Named Professor, HOD in the faculty tab (and Professor & Head, Advisory Board chairman); the page gives only a resume link, no email.
- Electronics and Instrumentation Engineering: A web.sit.ac.in profile (?p=11742) lists Dr. Latha H K E as 'Professor, HOD' (lathahke@sit.ac.in) but does not say which department, so it was not paired.
- Information Science and Engineering: From an undated faculty profile on web.sit.ac.in that reads Professor, HOD and Head of Department (ISE); not confirmed on the current department page.
- Mechanical Engineering: The address was published as hrpurush[at]sit.ac.in on the department's Google Site, not on the main sit.ac.in site. The page is undated.
- Chemistry: A web.sit.ac.in profile (?p=11657) lists Dr. H. S. Lalithamba as 'Professor, HOD' (hsl@sit.ac.in) but does not name the department, so it was not paired.
- Pages used: https://sit.ac.in/electrical-and-electronics-engineering/ , https://web.sit.ac.in/?p=11406 , https://web.sit.ac.in/?p=12439

## Band 201-300: Sikkim Manipal Institute of Technology (gaps)
Official site: https://www.smu.edu.in/smit/

- No head email for 1 of 14: Department of Psychology.
- Confirm current heads of EEE, Mechanical, Chemistry and Mathematics (pages conflict) and find the Psychology head.
- Department of Computer Science & Engineering: Page also gives a personal address, udit.c@smit.smu.edu.in, beside the HOD address.
- Department of Electrical & Electronics Engineering: The same page lists Dr. Amit Kumar Singh as 'Professor & HOD' in the faculty section, and Ansari's profile says Ansari was HOD until June 2025, so the contact block may be out of date.
- Department of Mechanical Engineering: The same page's faculty list gives Dr. Manish Kumar Roy as 'Associate Professor & HOD', so the current head is unclear.
- Department of Chemistry: Same page lists Prof. (Dr.) Nayan Kamal Bhattacharyya as 'Professor & Head, Department of Chemistry, 31 May 2021 - Present' in that person's experience entry, so the current head is unclear.
- Department of Mathematics: Same page's faculty section lists Dr Archit Ajay Yajnik as 'Addtional Professor & HOD', so the current head is unclear.
- Department of Physics: Address uses smu.edu.in, unlike the other departments' smit.smu.edu.in addresses.
- Department of Physical Education & Sports: Listed as 'HoD (In charge)'; the email sits in a contact block titled Convenor & Sr. Sports Officer and is a personal address.
- Department of Psychology: Page names no head; its only contact block is the Physical Education convenor's.
- Pages used: https://www.smu.edu.in/smit/dept-of-Artificial-intelligence-and-Data-science.php , https://www.smu.edu.in/smit/dept-of-Electronics-communication-engineering.php , https://www.smu.edu.in/smit/dept-of-chemistry.php

## Band 201-300: Silicon University, Odisha, Bhubaneswar (gaps)
Official site: https://silicon.ac.in/

- No head email for 1 of 7: Integrated Healthcare Technology.
- Find the Integrated Healthcare Technology head by hand.
- Integrated Healthcare Technology: Department page and its linked 'Know Your Faculty' page name no head.
- Pages used: https://silicon.ac.in/bbsr-home/department-of-basic-sciences-humanities/ , https://silicon.ac.in/bbsr-home/department-of-computer-applications/ , https://silicon.ac.in/bbsr-home/department-of-computer-science-engineering

## Band 151-200: Sona College of Technology (gaps)
Official site: https://www.sonatech.ac.in

- No head email for 14 of 15: Mechanical Engineering, Mechatronics Engineering, Electrical & Electronics Engineering, Electronics & Communication Engineering, Biomedical Engineering, Information Technology, Civil Engineering, Fashion Technology, Master of Business Administration, Master of Computer Applications, Mathematics, Science, English, General Engineering.
- HOD emails missing for most departments; check each department's faculty page (e.g. sonatech.ac.in/<dept>/...faculty...) for the head.
- Mechanical Engineering: Search listing titled Dr. D. SENTHIL KUMAR 'Professor / HOD' (senthilkumard@sonatech.ac.in), but the profile page itself does not state he is HOD, so not recorded.
- Pages used: https://sonatech.ac.in/cse/sona-pg-faculty-cse.php

## Band 201-300: Sree Vidyanikethan Engineering College (check)
Official site: https://www.mbu.asia/school-of-engineering/

- Computing departments (CSE, IT and related), which were part of the former SVEC, now sit in MBU's School of Computing; their heads were not collected.
- Dept. Electronics and Communication Engineering; Dept. Electrical and Electronics Engineering; Dept. of Civil Engineering: Page belongs to Mohan Babu University, the successor of SVEC.
- Dept. of Mechanical Engineering: Titled 'Program Head' rather than HOD; page belongs to Mohan Babu University.
- Pages used: https://www.mbu.asia/dept-of-civil-engineering-2/ , https://www.mbu.asia/dept-of-electrical-and-electronics-engineering/ , https://www.mbu.asia/dept-of-electronics-and-communication-engineering/

## Band 201-300: Sri Eshwar College of Engineering (gaps)
Official site: https://sece.ac.in/

- No head email for 7 of 12: Computer Science Engineering (Artificial Intelligence & Machine Learning), Artificial Intelligence & Data Science (AI&DS), Computer Science Engineering (Cybersecurity), Computer Science & Business Systems (CSBS), Computer & Communication Engineering (CCE), Electronics Engineering (VLSI Design and Technology), Science & Humanities (S&H).
- Check the heads of AI&ML, AI&DS, Cybersecurity, CSBS, CCE, VLSI and S&H on their department pages. On every page read, the shown HoD address and its mailto link differ (the link goes to <dept>_support@sece.ac.in).
- Computer Science and Engineering (CSE): The shown address's mailto link goes to cse_support@sece.ac.in.
- Electronics & Communication Engineering (ECE): The shown address's mailto link goes to ece_support@sece.ac.in.
- Electrical & Electronics Engineering (EEE): The shown address's mailto link goes to eee_suppport@sece.ac.in.
- Information Technology (IT): The shown address's mailto link goes to it_support@sece.ac.in.
- Mechanical Engineering (MECH): The shown address's mailto link goes to mech_support@sece.ac.in.
- Pages used: https://sece.ac.in/department-computer-science-engineering-2/ , https://sece.ac.in/department-electrical-electronics-engineering/ , https://sece.ac.in/department-electronics-communication-engineering/

## Band 201-300: Sri Manakula Vinayagar Engineering College (gaps)
Official site: https://smvec.ac.in/

- No head email for 19 of 19: Electrical and Electronics Engineering, Electronics and Communication Engineering, Computer Science Engineering, Information Technology, Instrumentation and Control Engineering, Mechanical Engineering, Civil Engineering, Biomedical Engineering, Mechatronics, Computer Science and Engineering and Business Systems (CSBS), Computer and Communication Engineering (CCE), Artificial Intelligence and Data Science (AI & DS), School of Architecture, Department of Management Studies, Master of Computer Applications (MCA), Mathematics, Physics, Chemistry, English.
- Not revisited in retry 6 (time); HOD emails and the remaining heads still need a browser read of department pages.
- Electrical and Electronics Engineering; Electronics and Communication Engineering; Computer Science Engineering; Mechanical Engineering: The HoD email on the page is hidden by Cloudflare email protection and could not be read.
- Pages used: https://smvec.ac.in/department-of-computer-science-and-engineering/ , https://smvec.ac.in/department-of-electrical-and-electronics-engineering/ , https://smvec.ac.in/department-of-electronics-and-communication-engineering/

## Band 151-200: Sri Ramakrishna Engineering College (gaps)
Official site: https://srec.ac.in

- No head email for 18 of 18: Civil Engineering, Mechanical Engineering, Computer Science and Engineering, AI and Data Science, M.Tech CSE, Electronics and Communication Engg., Information Technology, Aeronautical Engineering, Electrical & Electronics Engineering, Electronics and Instrumentation Engg., Biomedical Engineering, Nanoscience and Technology, Physics, English, MBA, Robotics and Automation, Chemistry, Mathematics.
- No HOD emails published; names only (from the 2025-26 AICTE disclosure). Department pages could be checked for emails.
- Pages used: https://srec.ac.in/department/eee , https://srec.ac.in/themes/frontend/document/nba/aicte-approvals/AICTE-Mandatory-Disclosure-2025-2026.pdf

## Band 151-200: Sri Sai Ram Institute of Technology (gaps)
Official site: https://sairamit.edu.in

- No head email for 10 of 10: Computer Science Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Information Technology, Department of Humanities and Science, Mechanical Engineering, Computer and Communication Engineering (CCE), Artificial Intelligence and Data Science, CSE (Cyber Security), Department of Management Studies.
- No HOD emails published; names only. Department sites hide contact emails behind Cloudflare, so a browser pass may show them.
- Pages used: https://sairamit.edu.in/administration/

## Band 151-200: Sri Sairam Engineering College (gaps)
Official site: https://sairam.edu.in

- No head email for 3 of 19: CSE (IoT), MZ (Mechatronics), CCE.
- Conflicting heads for CIVIL and ECE between department sites and the people page; MECH email printed as hod.cse@ on the people page.
- ECE: Conflicting heads: the ECE site contact page (https://ece.sairam.edu.in/contact-us/) names Dr J Raja, Professor & Head and Dean Academic, with the same hod.ece@sairam.edu.in; the people page lists Dr. J. Raja as Principal, so the contact page is likely outdated.
- MECH: The people page lists Dr.B.Vijaya Ramnath as Professor & Head but prints his email as hod.cse@sairam.edu.in, which looks like a typo (that address is CSE's); the mandatory disclosure gives hod.mech@sairam.edu.in, kept here.
- M.Tech CSE: People page lists her as head of CSE M.Tech (5-year integrated); email is a personal college address, not a hod.* mailbox.
- CSBS: Listed as Associate Professor & Head.
- CIVIL: Conflicting heads: the civil department contact post dated Oct 27 2023 (https://civil.sairam.edu.in/category/civil/) names Mr. S. Kandasamy (first-pass head) as Head with hod.civil@sairam.edu.in; the people page names Dr. R. Pamila with the same address.
- MBA: People page lists him under Management Studies; first pass named Dr. Kaliyamoorthy Maran. Address looks like a director/HOD role mailbox.
- CSE: Named only in committee tables of the mandatory disclosure updated January 2026; generic HOD address.
- ICE: Document writes the department as 'EICE'; the site lists EIE and ICE separately, so the match to ICE rests on the email prefix.
- CSE (AI & ML): Document writes the department as 'AIML'; named in the Equal Opportunity Cell table, January 2026.
- MU: Listed as 'Professor &HOD Mech& Automation' in the grievance table, January 2026.
- Pages used: https://sairam.edu.in/people/ , https://sairam.edu.in/wp-content/uploads/2026/02/SSEC-MD-Feb-2026.docx.pdf

## Band 201-300: Sri Venkateswara College of Engineering (gaps)
Official site: http://www.svce.ac.in/

- No head email for 14 of 14: Chemistry, Mathematics, Physics, Automobile Engineering, Biotechnology, Chemical Engineering, Civil Engineering, Computer Science Engineering, Electrical & Electronics Engineering, Electronics & Communication Engineering, Humanities & Social Sciences, Information Technology, Mechanical Engineering, Marine Engineering.
- No HOD emails found; heads named only in a 2024 document. The SVCE Contacts and Intercom Directory PDFs (robots-blocked for the fetcher) and the department People pages should be checked in a browser.
- Automobile Engineering; Biotechnology; Chemical Engineering; Civil Engineering; Computer Science Engineering; Electrical & Electronics Engineering; Electronics & Communication Engineering; Information Technology; Mechanical Engineering; Marine Engineering: Head named only in the October 2024 Academic Council constitution, so may be out of date.
- Pages used: https://svce.ac.in/wp-content/uploads/2024/10/Constitution-of-Academic-Council-Oct-2024.pdf

## Band 201-300: Sri Venkateswara College of Engineering and Technology (gaps)
Official site: https://svcetedu.org/

- No head email for 11 of 18: Artificial Intelligence, AI & DS, CSE(AI&ML), CSE(IOT), CSE(DS), CSE(AI), CSE(CS), Computer Science and Business Systems (CSBS), Electronics & Communication Engineering, Master of Business Administration, Bachelor of Computer Applications.
- Read the ECE HOD email on the ECE page by hand, and the HOD blocks for the CSE specialisations, AI, MBA and BCA pages.
- AI & DS: Page names Mrs. S.KOKILA as HOD but its profile text says the department is headed by Dr. M. Lavanya; the only nearby email, hodcsm@svcetedu.org, sits under another faculty member.
- Electronics & Communication Engineering: Email not found: the fetched page text (about 120,000 characters, read in full) and the contact-information page show no HOD email; the faculty table lists Dr. D.SRIHARI as Professor & Hod.
- Mechanical Engineering: The same page's faculty table lists Dr. S. Arunsaco as Associate Professor while the profile and contact block say HOD & Professor.
- Pages used: https://svcetedu.org/ai-ds-department , https://svcetedu.org/civil-department , https://svcetedu.org/cse-department

## Band 201-300: Sri Venkateswara College of Engineering, Tirupati (gaps)
Official site: https://svce.edu.in/

- No head email for 12 of 12: Computer Science & Engineering, CSE - AI & ML, CSE - Data Science, CSE - Cyber Security, Information Technology, Electronics & Communication Engineering, Electrical & Electronics Engineering, Mechanical Engineering, Civil Engineering, Master of Business Administration, Master of Computer Applications, Science & Humanities.
- No HOD names or emails published on department pages.
- Computer Science & Engineering: Page shows only a 'HOD-CSE' heading with no name or email.
- Electronics & Communication Engineering: Page shows only a 'HOD-ECE' heading with no name or email.

## Band 201-300: Sri Venkateswara University (check)
Official site: https://svuniversity.edu.in

- ECE, Mechanical, Civil and Chemical heads come from HOD tabs with personal webmail; confirm official addresses if needed.
- Computer Science and Engineering: HOD tab also lists a second, gmail address (svuvivek@gmail.com).
- Electrical and Electronics Engineering: HOD tab also lists a gmail address (chandu.jinka@gmail.com).
- Electronics and Communication Engineering; Civil Engineering: Named in the department page's HOD tab (checked in browser), which gives designation Professor but not the word Head; personal webmail address.
- Mechanical Engineering: Named in the department page's HOD tab (checked in browser), which gives designation Professor but not the word Head; personal webmail address. A second address kdharmereddy@yahoo.co.in is also listed.
- Chemical Engineering: Named in the department page's HOD tab (checked in browser), which gives designation Professor but not the word Head; personal webmail address. Bio elsewhere on the page calls this person an Assistant Professor.
- Pages used: https://svuniversity.edu.in/departments_engg/chemical-engineering/ , https://svuniversity.edu.in/departments_engg/civil-engineering/ , https://svuniversity.edu.in/departments_engg/computer-science-and-engineering/

## Band 201-300: St. Joseph's Institute of Technology (gaps)
Official site: https://stjosephstechnology.ac.in/

- No head email for 8 of 9: Computer Science and Engineering, CSE (Cyber Security), Electronics and Communication Engineering, Electrical and Electronics Engineering, Information Technology, Artificial Intelligence and Data Science, Science and Humanities, MBA.
- HOD names only on faculty pages; only Mech has an HOD email (with a typo domain); CYS, AI&DS, S&H, MBA not checked.
- Electrical and Electronics Engineering: Faculty page lists no head.
- Mechanical Engineering: Domain is spelled 'stjosephstechnoloy' (missing g), likely a typo for the college domain; no head named.
- Pages used: https://stjosephstechnology.ac.in/web/cse/teaching.php , https://stjosephstechnology.ac.in/web/ece/teaching.php , https://stjosephstechnology.ac.in/web/it/teaching.php

## Band 201-300: St. Josephs College of Engineering (gaps)
Official site: https://stjosephs.ac.in/

- No head email for 6 of 6: Computer Science and Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Mechanical Engineering, Chemical Engineering, Mechatronics.
- Names only; no HOD emails; full department list not confirmed (site timed out in browser).
- Computer Science and Engineering: Read from a stored copy; live page timed out in browser.
- Electronics and Communication Engineering; Mechanical Engineering; Chemical Engineering: Read from a stored copy.
- Electrical and Electronics Engineering: Page shows the title 'Professor & Head' with no name.
- Mechatronics: Department established 2024; no head named.
- Pages used: https://stjosephs.ac.in/DW/CSE/index.html , https://stjosephs.ac.in/DW/Chemical/index.html , https://stjosephs.ac.in/DW/ECE/index.html

## Band 201-300: Teerthanker Mahaveer University (gaps)
Official site: https://www.tmu.ac.in/

- No head email for 5 of 5: Computer Science and Engineering, Mechanical Engineering, Civil Engineering, Electrical Engineering, Electronics and Communication Engineering.
- No department pages or HOD names found on the official site; CCSIT college page not checked.

## Band 151-200: Tezpur University (gaps)
Official site: https://www.tezu.ernet.in

- No head email for 8 of 10: Applied Sciences, Computer Sc. & Engineering, Design, Electrical Engineering, Energy, Food Engineering & Technology, Mechanical Engineering, Vocational Studies & Skill Development.
- HOD emails missing for 8 engineering departments; CSE and Mechanical pages are frame based and need a browser; science departments in other schools not covered.
- Civil Engineering: Generic HOD address; page also gives personal address deka.s@tezu.ernet.in.
- Computer Sc. & Engineering: Department page is frame or JS based; no readable content.
- Electronics & Comm. Engineering: Generic HOD address.
- Mechanical Engineering: Department page is frame based and its about page shows no head or email.
- Pages used: http://www.tezu.ernet.in/delect/ , https://www.tezu.ernet.in/dcivil/index.php , https://www.tezu.ernet.in/soe/about-us.html

## Band 101-150: The NorthCap University (gaps)
Official site: https://www.ncuindia.edu

- No head email for 6 of 6: Department of Computer Science and Engineering, Department of Multidisciplinary Engineering (MDE), Department of Applied Sciences, Department of EECE, Department of CE, Department of ME.
- No HOD emails are published (names only), and the CSE head differs between two pages.
- Department of Computer Science and Engineering: The department page names Dr. Meghna Sharma as Officiating HOD, but the School of Engineering page (?p=177) names Dr. Kavita Khanna as Head of the Department.
- Department of Applied Sciences: Listed as 'Officiating HOD - APS'.
- Department of EECE; Department of CE; Department of ME: Shown only as a tab on ?p=177 with no linked page.
- Pages used: https://www.ncuindia.edu/school/department-of-cse/ , https://www.ncuindia.edu/school/department-of-mde/ , https://www.ncuindia.edu/school/school-of-applied-sciences/

## Band 101-150: Thiagarajar College of Engineering (gaps)
Official site: https://tce.edu

- No head email for 1 of 17: Fashion Technology.
- Fashion Technology HOD email not published; everything else is on one page.
- Mechanical Engineering; Electrical & Electronics Engineering; Mechatronics; Mathematics; Chemistry; Languages; Artificial Intelligence: Listed as HOD I/c (in charge).
- Fashion Technology: Listed as HOD I/c; no email is given.
- Pages used: https://tce.edu/academics/hod

## Band 101-150: University College of Engineering, Osmania University (gaps)
Official site: https://www.uceou.edu

- No head email for 5 of 7: Bio-Medical Engineering, Electrical Engineering, Electronics & Communication Engineering, Mechanical Engineering, Mining Engineering.
- Most HOD emails are missing; the Mechanical and ECE department pages were not read; names are from osmania.ac.in; and the Civil email is a Gmail address.
- Bio-Medical Engineering: The head is named on osmania.ac.in (parent university), not on uceou.edu; the page is undated.
- Civil Engineering: The name is from osmania.ac.in. The email is a Gmail address shown on the Civil page as 'Mail Id' with the head's mobile number; the page does not say it is the HOD's.
- Computer Science & Engineering: The name is from osmania.ac.in; the generic HOD email is from the uceou.edu CSE page.
- Electrical Engineering: The name is from osmania.ac.in. The department page gives only a department Yahoo address (electengg_uceou@yahoo.co.in), not an HOD email.
- Electronics & Communication Engineering; Mechanical Engineering: The name is from osmania.ac.in; the department page was not read.
- Mining Engineering: The head is listed only as 'The Principal, UCE, OU'.
- Pages used: https://www.osmania.ac.in/dept-heads.php , https://www.uceou.edu/dept-civil.php , https://www.uceou.edu/dept-cse.php

## Band 101-150: University of Allahabad (check)
Official site: https://www.allduniv.ac.in

- Only engineering and science departments were recorded; other faculties are on the same page if needed.
- Electronics and Communication: The page also lists rajeev_jk@rediffmail.com.
- Physics: The page also lists mangu167@yahoo.co.in.
- Zoology: The page also lists drkapinder@allduniv.ac.in.
- Biochemistry: The page also lists akpandey23@rediffmail.com.
- Earth and planetary Science: The page also lists ssdasepsau@gmail.com.
- Pages used: https://allduniv.ac.in/hod

## Band 201-300: Uttaranchal University (gaps)
Official site: https://uudoon.in/

- No head email for 5 of 5: Computer Science and Engineering (Uttaranchal Institute of Technology), Civil Engineering, Aerospace Engineering, Mechanical Engineering, School of Applied & Life Sciences.
- No HOD names or emails published; only directors named.
- Computer Science and Engineering (Uttaranchal Institute of Technology): Dr. Sumit Chaudhary is named Professor & Director of the institute, not HOD of a department.
- School of Applied & Life Sciences: Named as Director, School of Applied & Life Sciences on the governance page, not as HOD.
- Pages used: https://www.uudoon.in/

## Band 151-200: Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology (gaps)
Official site: https://vnrvjiet.ac.in

- No head email for 12 of 16: AE, CE, ME, EIE, H&S, CSE (DS, CS & AIDS), CSE (AIML&IOT), Biotechnology, Chemistry, English, Mathematics & Management Sciences, Physics.
- Read the remaining department pages (ae, civil, mech, ei, cse-ds, cse-aiml, biotech and sciences) for current heads; emails use domain vnrvjiet.in.
- AE; CE; ME; EIE; CSE (DS, CS & AIDS); CSE (AIML&IOT): From an organization chart dated 9 March 2022; text extraction paired labels and names by order, so check the pairing. Department page on the new site was not read in this pass; head is from the 2022 chart and may be outdated.
- ECE: Role mailbox shown with the head in the "Message from the HOD" section. Email domain vnrvjiet.in differs from the website domain vnrvjiet.ac.in (faculty emails on the site use the same vnrvjiet.in domain). The 2022 organization chart named Dr. Poonam Upadyay.
- IT: Role mailbox shown with the head in the "Message from the HOD" section. Email domain vnrvjiet.in differs from the website domain vnrvjiet.ac.in (faculty emails on the site use the same vnrvjiet.in domain). The 2022 organization chart named Dr. R. Manjula Sri.
- EEE: Role mailbox shown with the head in the "Message from the HOD" section. Email domain vnrvjiet.in differs from the website domain vnrvjiet.ac.in (faculty emails on the site use the same vnrvjiet.in domain). The 2022 organization chart named Dr. D. Srinivasa Rao.
- H&S: From an organization chart dated 9 March 2022; text extraction paired labels and names by order, so check the pairing.
- CSE, CSBS: Role mailbox shown with the head in the "Message from the HOD" section. Email domain vnrvjiet.in differs from the website domain vnrvjiet.ac.in (faculty emails on the site use the same vnrvjiet.in domain). The 2022 organization chart named Dr. S. Nagini.
- Biotechnology; Chemistry; English; Mathematics & Management Sciences; Physics: Listed in the site map; page not read in this pass.
- Pages used: https://vnrvjiet.ac.in/assets/images/ORGANIZATION-CHART.pdf , https://www.vnrvjiet.ac.in/departments/cse , https://www.vnrvjiet.ac.in/departments/ece

## Band 151-200: Vardhaman College of Engineering (gaps)
Official site: https://vardhaman.org

- No head email for 13 of 13: CSE, INF, CSM, CSD, ECE, EEE, MEC, CIV, MBA, Physics, Chemistry, English, Mathematics.
- No HOD emails published on the core team page; names only. Check department subsites (e.g. civil.vardhaman.org) for emails; fetch budget ran out.
- Pages used: https://vardhaman.org/the-core-team/

## Band 151-200: Veer Surendra Sai University of Technology (gaps)
Official site: https://www.vssut.ac.in

- No head email for 2 of 16: Biomedical Engineering, Safety and Fire Engineering.
- Biomedical Engineering and Safety and Fire Engineering heads have no published email; Civil head differs between official pages.
- Architecture: Page lists three addresses for the head: bharati_mohapatra@yahoo.com, hod_architecture@vssut.ac.in and bmohapatra_arch@vssut.ac.in.
- Chemistry: Head-of-department page names Dr. Trinath Biswal, but the Chemistry page names Dr. Achyut Kumar Panda (akpanda_chem@vssut.ac.in) as head; head_chem@ is the page's generic head address.
- Civil Engineering: Personal gmail address, not the college domain; the pages/head-of-department page names Prof. Ramakant Panigrahi as head, while the department page and list-of-office-bearers.php name Prof. Anil Kumar Kar.
- Computer Science & Engineering: Generic head address; department page spells the name Himansu while the HOD page spells it Himanshu.
- Electrical Engineering: Page also lists a personal yahoo.co.in address for the head.
- Electrical & Electronics Engineering: Generic HOD address; page also gives gyanbiswal@vssut.ac.in for the head.
- Electronics & TC Engineering; Mathematics: Page also lists a personal gmail address for the head.
- Humanities: Only a personal gmail address is published, not a college-domain one.
- Metallurgy & Material Engineering: Generic head address from the Contact section; the faculty block also gives skbadjena_mme@vssut.ac.in and a gmail address.
- Physics: head_phy@ is the department contact address; the head's own profile block gives only a personal gmail address (sunanda.patri@gmail.com).
- Production Engineering: Contact section also gives head_prod@vssut.ac.in as the HOD address.
- Pages used: https://vssut.ac.in/pages/head-of-department , https://www.vssut.ac.in/department/architecture/ , https://www.vssut.ac.in/department/chemical-engineering/

## Band 101-150: Veermata Jijabai Technological Institute (gaps)
Official site: https://vjti.ac.in

- No head email for 1 of 13: Mathematics.
- Several departments name two different heads on the same page (Civil, Electrical, Structural, Humanities, MCA, Chemistry); confirm the current head. Mathematics head not recorded.
- Computer Engineering & Information Technology: Published as vbnikam[at]it[dot]vjti[dot]ac[dot]in.
- Mechanical Engineering: Published as ssnaik[at]me[dot]vjti[dot]ac[dot]in.
- Electronics Engineering: Published as rapatil[at]el[dot]vjti[dot]ac[dot]in.
- Structural Engineering: Published as vbdeshmukh[at]st[dot]vjti[dot]ac[dot]in in the Teaching Staff section; the Regular Faculty table on the same page names Dr. K.K. Sangle (kksangle@st.vjti.ac.in) as Dean Academics & Head.
- Technical & Applied Chemistry: Published as vskashid[at]hs[dot]vjti[dot]ac[dot]in on the HoD card; a Degree Staff table on the same page names Dr. Sujata Parmeswaran as Head (hod_chemistry@hs.vjti.ac.in, sujathap@hs.vjti.ac.in).
- Mathematics: The Mathematics page shows Dr. Neha Mehra as HoD with the humanities HOD address and Dr. K.K. Sangle as Head, which look copied from the Humanities page, so no head was recorded.
- Humanities & Management: Generic HOD address; the Teaching Staff section names Dr. Neha Mehra as HoD, while the Degree Staff table names Dr. K.K. Sangle as Head with the same address.
- Civil & Environmental Engineering: Published as susayyad[at]ci[dot]vjti[dot]ac[dot]in in the staff directory (HoD, Assistant Professor); an older Degree Staff table on the same page names Dr. A.S. Wayal (aswayal@ci.vjti.ac.in) as Associate Professor & Head.
- Electrical Engineering: Published as hbchoudhari[at]ee[dot]vjti[dot]ac[dot]in in the staff directory; email spelling (choudhari) differs from the name (Chaudhari). A Degree Staff table on the same page names Dr. S.R. Wagh (srwagh@ee.vjti.ac.in) as Head.
- Production Engineering: Published as dnraut[at]pe[dot]vjti[dot]ac[dot]in and also plainly in the Degree Staff table.
- Textile Engineering: Generic HOD (degree) address from the contact section; staff directory also gives spborkar[at]tx[dot]vjti[dot]ac[dot]in. An older table names Dr. Neha Mehra as Head, and separate diploma heads are listed.
- Master of Computer Applications: Published as apai[at]mc[dot]vjti[dot]ac[dot]in in the profile section (HOD, Assistant Professor); a table on the same page names Prof. [Ms] Swati Chopade as Incharge Head MCA (schopade@mc.vjtistaging.vjti.ac.in).
- Physics: Generic HOD address; the same cell also gives dswavhal@hs.vjti.ac.in (name spelled Wahval, email Wavhal).
- Pages used: https://vjti.ac.in/civil-environmental-engineering/ , https://vjti.ac.in/computer-it/ , https://vjti.ac.in/electrical-engineering/

## Band 151-200: Velagapudi Ramakrishna Siddhartha Engineering College (gaps)
Official site: https://siddhartha.edu.in

- No head email for 7 of 12: Department of Electrical and Electronics Engineering, Department of Artificial Intelligence, Department of Chemistry, Department of Mathematics, Department of Physics, Department of English, Department of Computer Applications (MCA).
- HOD emails missing for EEE, AI, Chemistry, Maths, Physics, MCA and English; five of the found emails are on the older vrsiddhartha.ac.in domain.
- Department of Computer Science and Engineering: Name from the department page and Administration page; email from the head's own profile PDF (2025). The email uses the older vrsiddhartha.ac.in domain, while the current official site is siddhartha.edu.in.
- Department of Electronics and Communication Engineering: Name from the department page; email from the head's profile PDF (2025), which also gives vrdhulipalla@vrsiddhartha.ac.in. The email uses the older vrsiddhartha.ac.in domain, while the current official site is siddhartha.edu.in.
- Department of Electrical and Electronics Engineering: Department page shows a mail icon but no readable address for the head.
- Department of Electronics and Instrumentation Engineering: Name from the Administration page; email from the head's profile PDF (2025). The email uses the older vrsiddhartha.ac.in domain, while the current official site is siddhartha.edu.in.
- Department of Mechanical Engineering: Personal address from the head's profile PDF (2025), not a generic HOD mailbox. The email uses the older vrsiddhartha.ac.in domain, while the current official site is siddhartha.edu.in.
- Department of Civil Engineering: Name from the Administration page; email from the head's profile PDF (2026), which also lists a personal college address and a gmail address. The email uses the older vrsiddhartha.ac.in domain, while the current official site is siddhartha.edu.in.
- Department of Artificial Intelligence: No HOD email published on the department page.
- Department of Chemistry; Department of Mathematics; Department of Physics; Department of Computer Applications (MCA): Name only, from the Academic Council list on the Administration page.
- Pages used: https://siddhartha.edu.in/deans/ , https://siddhartha.edu.in/departments/ai , https://siddhartha.edu.in/departments/eee

## Band 151-200: Vels Institute of Science Technology and Advanced Studies (VISTAS) (gaps)
Official site: https://vistas.ac.in

- No head email for 9 of 9: Department of Artificial Intelligence and Machine Learning, Department of Bioengineering, Department of Biomedical Engineering, Department of Civil Engineering, Department of Computer Science and Engineering, Department of Data Science and Information Technology, Department of Electrical and Electronics Engineering, Department of Electronics and Communication Engineering, Department of Mechanical Engineering.
- No HOD emails published on the pages read; names only. The VISTAS Official Directory 2026 PDF may list emails but could not be opened.
- Department of Artificial Intelligence and Machine Learning; Department of Bioengineering; Department of Biomedical Engineering; Department of Computer Science and Engineering; Department of Data Science and Information Technology; Department of Electrical and Electronics Engineering; Department of Electronics and Communication Engineering; Department of Mechanical Engineering: No HOD email published; the page gives only the general vels@vistas.ac.in address.
- Department of Civil Engineering: Head is 'Assistant Professor & Head i/c'; No HOD email published; the page gives only the general vels@vistas.ac.in address.
- Pages used: https://vistas.ac.in/school-of-engineering-technology/

## Band 201-300: Vidya Jyothi Institute of Technology (gaps)
Official site: https://vjit.edu.in/

- No head email for 10 of 10: Computer Science and Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Information Technology, Mechanical Engineering, Civil Engineering, CSE (Data Science), CSE (AI & ML), MBA, Humanities & Sciences.
- HOD names published; no HOD emails.
- MBA; Humanities & Sciences: Not checked.
- Pages used: https://vjit.edu.in/civil/ , https://vjit.edu.in/cse-aiml/ , https://vjit.edu.in/cse-ds/

## Band 151-200: Vignan Institute of Technology and Science (gaps)
Official site: https://vignanits.ac.in

- No head email for 12 of 12: CSE, CSE (AI & ML), CSE (Data Science), CSE (IT), AI & ML, AI & DS, EIE, ECE, EEE, Mechanical, Civil, BS&H.
- No HOD names or emails read; department pages need a browser (cse.php refused the fetch).

## Band 201-300: Vignan's Institute of Information Technology (gaps)
Official site: https://vignaniit.edu.in/

- No head email for 8 of 12: Civil Engineering, Information Technology, Electronics & Computer Engineering, CSE (Artificial Intelligence), CSE (Data Science), CSE (Cyber Security), Artificial Intelligence & Data Science, Basic Science & Humanities.
- Not revisited in retry 6 (time); the 8 department cards other than CSE/ECE/EEE/ME still need a browser read.
- Computer Science & Engineering; Electronics & Communication Engineering; Electrical & Electronics Engineering; Mechanical Engineering: Generic HOD address shown in the department's Contact Information block.
- Civil Engineering; Information Technology; Electronics & Computer Engineering; CSE (Artificial Intelligence); CSE (Data Science); CSE (Cyber Security); Artificial Intelligence & Data Science; Basic Science & Humanities: Department page not read (each opens only by clicking a card in the JS site).
- Pages used: https://vignaniit.edu.in/department/cse , https://vignaniit.edu.in/department/ece , https://vignaniit.edu.in/department/eee

## Band 101-150: Vishwakarma Institute of Technology (check)
Official site: https://www.vit.edu

- Computer Engineering (Software Engineering): A second page (https://www.vit.edu/CS-Software-Engineering/) for the same programme names Prof. (Dr.)Pravin Futane as HOD with the same hodcese@vit.edu email.
- Computer Science & Engineering (Data Science): The address appears as the department contact next to the HOD's name; it is a personal address, not a generic HOD one.
- Artificial Intelligence & Data Science; Chemical Engineering; Civil Engineering; Computer Sciences & Engineering (AI); Computer Science and Engineering (AI & ML); Computer Science & Engineering (IoT and Cyber Security Including Blockchain Technology); Electronics and Telecommunication Engineering; Engineering, Science & Humanities; Instrumentation Engineering: Generic HOD address shown as the department contact next to the HOD name.
- Computer Engineering: Generic HOD address listed under For Academics.
- Information Technology: Generic HOD address shown as the department contact next to the HOD name. The same person is named HOD on the CS-Software-Engineering page.
- Multidisciplinary Engineering: Generic HOD address; a parent testimonial on the same page mentions Dr. C. M. Mahajan as HOD. Same head as Engineering, Science & Humanities.
- Pages used: https://www.vit.edu/AIDSC/ , https://www.vit.edu/CE-Software-Engineering/ , https://www.vit.edu/CIVIL/

## Band 151-200: Visvesvaraya Technological University (gaps)
Official site: https://www.vtu.ac.in

- No head email for 5 of 7: Aerospace Engineering, Applied Sciences, Civil Engineering, Mechanical Engineering, Management Studies.
- Chairperson details for Civil, Mechanical, Aerospace, Applied Sciences and Management not read; fetch budget ran out. English names for CSE/ECE heads should be checked.
- Computer Science and Engineering: Name is written in Kannada on the page (Dr. S. A. Angadi); title is Chairperson; generic chair address.
- Electronics and Communication Engineering: Name is written in Kannada on the page (Dr. Meghana Kulkarni); title is Chairperson.
- Pages used: https://vtu.ac.in/%e0%b2%8e%e0%b2%b2%e0%b3%86%e0%b2%95%e0%b3%8d%e0%b2%9f%e0%b3%8d%e0%b2%b0%e0%b2%be%e0%b2%a8%e0%b2%bf%e0%b2%95%e0%b3%8d%e0%b2%b8%e0%b3%8d-%e0%b2%ae%e0%b2%a4%e0%b3%8d%e0%b2%a4%e0%b3%81-%e0%b2%95%e0%b2%ae/ , https://vtu.ac.in/%e0%b2%95%e0%b2%82%e0%b2%aa%e0%b3%8d%e0%b2%af%e0%b3%82%e0%b2%9f%e0%b2%b0%e0%b3%8d-%e0%b2%b8%e0%b2%be%e0%b2%af%e0%b2%bf%e0%b2%a8%e0%b3%8d%e0%b2%b8%e0%b3%8d-%e0%b2%ae%e0%b2%a4%e0%b3%8d%e0%b2%a4%e0%b3%81/

## Band 201-300: Walchand College of Engineering, Sangli (gaps)
Official site: https://walchandsangli.ac.in/

- No head email for 11 of 11: Civil Engineering, Applied Mechanics, Mechanical Engineering, Electrical Engineering, Electronics Engineering, Computer Science and Engineering, Information Technology, Robotics and Automation, Artificial Intelligence and Machine Learning, Design, Humanities and Sciences.
- No HOD emails published; names only.
- Design: No HoD for Design listed on the Heads and Deans page.
- Pages used: https://walchandsangli.ac.in/about/heads-and-deans/

## Band 151-200: Yeshwantrao Chavan College of Engineering (gaps)
Official site: https://ycce.edu

- No head email for 2 of 2: Computer Technology, Applied Sciences.
- Department list and HOD emails need to be filled; fetch budget ran out.
- Applied Sciences: URL seen in search results only; page not read.
- Pages used: https://ycce.edu/computer-technology-about-department/

## Overall 2. Indian Institute of Science, Bengaluru (gaps)
Official site: https://www.iisc.ac.in/

- No head email for 5 of 46: Interdisciplinary Mathematical Sciences, Quantum Technology Initiative, Axis Bank Centre for Mathematics and Computing, Centre of Excellence in Advanced Mechanics of Materials, Astronomy and Astrophysics Programme.
- Chair names come from the 2025-26 directory and carry no Prof./Dr. title; a few new initiatives (IMI, Quantum Technology, ABCMC, CAMM, Astronomy programme) have no chair listed.
- Interdisciplinary Mathematical Sciences: Directory lists no chair; the department contact page gives a convener address convener.imi@iisc.ac.in with no name.
- Interdisciplinary Centre for Water Research: Directory shows the same person as chair here and as GATE chair.
- Astronomy and Astrophysics Programme: Run under Physics; the department contact page lists chair.phy@iisc.ac.in for it.
- Pages used: https://www.iisc.ac.in/wp-content/uploads/2026/08/IISc_Directory-2025-26_Digital-Final.pdf

## Overall 8. All India Institute of Medical Sciences, New Delhi (gaps)
Official site: https://www.aiims.edu

- No head email for 54 of 54: Anaesthesiology, Pain Medicine and Critical Care, Anatomy, Biochemistry, Biomedical Engineering, Biophysics, Biostatistics, Biotechnology, Cardiology, Cardiothoracic & Vascular Surgery (CTVS), Centre for Community Medicine, College of Nursing, Dermatology & Venereology, Dietetics, Emergency Medicine, Endocrinology, Metabolism & Diabetes, Forensic Medicine and Toxicology, Geriatric Medicine, Gastroenterology and Human Nutrition, Gastrointestinal Surgery, Haematology, Hospital Administration, Laboratory Medicine, Medicine, Microbiology, Nephrology, Nuclear Medicine, Nuclear Magnetic Resonance, Nursing Department, Obstetrics and Gynaecology, Orthopaedics, Otorhinolaryngology, Pediatrics, Paediatric Surgery, Pathology, Pharmacology, Physiology, Physical Medicine & Rehabilitation, Burns & Plastic Surgery, Psychiatry, Pulmonary, Critical Care and Sleep Medicine, Radio Diagnosis, Reproductive Biology, Rheumatology, Surgical Disciplines, Transplant Immunology & Immunogenetics, Transfusion Medicine (Blood Centre, Main Hospital), Urology, Cardiac Anaesthesia, Cardiac Radiology, Medical Oncology, Surgical Oncology, Neurology, Neurosurgery, Neuro Anaesthesia.
- Head names left out: the only heads list found has a page address dated 25-1-15 and names Dr. Nikhil Tandon (now Director) as Endocrinology head. Fill current heads from each department page.
- The heads list looks dated (page address says 25-1-15, and Dr. Nikhil Tandon is now Director), so heads should be checked against each department page; no emails are published.
- Pages used: https://aiims.edu/index.php/en/component/content/article/79-about-aiims/2320-head-of-department-25-1-15

## Overall 9. Jawaharlal Nehru University (check)
Official site: https://www.jnu.ac.in

- Centres inside science schools (e.g. SLS, SPS, SES) are not on the central chairperson list and are recorded only at school level; many heads list personal gmail/yahoo addresses alongside official ones.
- Centre for East Asian Studies; Centre for Inner Asian Studies; Centre for Russian & Central Asian Studies; Centre of Arabic and African Studies; Centre for Chinese Studies; Centre for English Studies; Centre for French and Francophone Studies; Centre of Indian Languages; Centre for Linguistics; Centre for Persian & Central Asian Studies; Centre for Russian Studies; Centre for Spanish, Portuguese Italian & Latin American Studies; Centre for Economic Studies and Planning; Centre for Historical Studies; Centre for Media Studies; Centre for Philosophy; Centre for Political Studies; Centre for the Study of Social System; Centre of Social Medicine and Community Health; Zakir Husain Centre for Educational Studies; Atal Bihari Vajpayee School of Management and Entrepreneurship; Centre for the Study of Law & Governance; Special Centre for E-Learning; Special Centre for Nano Sciences; Special Centre for National Security Studies; Special Centre for Tamil Studies: Head's listed emails include a personal (non-institutional) address as shown on the official page.
- Chattarapati Shivaji Maharaj Centre for Security & Strategic Studies: No centre page link on the list; chairperson is the same as Centre for Inner Asian Studies and Dean of SIS.
- Centre for Studies in Science Policy; Centre for Womens Studies; Centre for the Study of Regional Development; Centre for the Study of Social Inclusion: The same person (Prof. Vivek Kumar, also Dean of SSS) is shown as chairperson of four SSS centres; may be an interim or placeholder entry.
- School of Arts & Aesthetics; School of Biotechnology; School of Computer and Systems Sciences; School of Engineering; School of Environmental Sciences; School of Life Sciences; School of Physical Sciences; School of Sanskrit and Indic Studies: Head's listed emails include a personal (non-institutional) address as shown on the official page. Recorded at school level with the Dean as head; the school's internal centres (if any) were not listed on the central pages.
- School of Computational & Integrative Sciences: Recorded at school level with the Dean as head; the school's internal centres (if any) were not listed on the central pages.
- Pages used: https://www.jnu.ac.in/dean-of-schools , https://www.jnu.ac.in/index.php/centres-chairperson

## Overall 10. Banaras Hindu University (gaps)
Official site: https://www.bhu.ac.in

- No head email for 142 of 142: Agad Tantra, Agricultural Economics, Agricultural Engineering, Agronomy, AIHC & Archaeology, Anaesthesiology, Anatomy, Animal Genetics And Breeding, Animal Nutrition, Applied Arts, Arabic, Bengali, Biochemistry, Biochemistry, IMS, Biophysics, Botany, Cardio Thoracic Surgery, Cardiology, Centre for Women's Studies and Development, Centre of Food Science & Technology, Centre of Forensic Science, Chemistry, Clinical Hematology, College of Nursing, Community Medicine, Computer Science, Dairy Science & Food Technology, Dance, Dental Science, Dermatology & Venereology, Dharmagama, Dharmashastra & Mimansa, Dravyaguna, Economics, Education, Endocrinology, English, Entomology & Agril Zoology, Environment and Sustainable Development, Extension Education, Foreign Languages, Forensic Medicine, French Studies, Gastroenterology, General Medicine, General Surgery, Genetics & Plant Breeding, Geography, Geology, Geophysics, Geriatric Medicine, German Studies, Hindi, History, History of Art, History of Visual Arts & Design, Home Science, Horticulture, Indian Languages, Instrumental Music, Interdisciplinary School of Life Sciences, Jain Bauddha Darshan, Journalism & Mass Communication, Jyotish, Kaumarbhritya & Bal Roga, Kaya Chikitsa, Kriya Sharir, Library And Information Science, Linguistics, Livestock Product Technology, Livestock Production And Management, Marathi, Mathematics, Medicinal Chemistry, Microbiology, Molecular And Human Genetics, Musicology, Mycology & Plant Pathology, Nephrology, Neurology, Neurosurgery, Obst & Gynaecology, Ophthalmology, Orthopaedics, Otorhinolaryngology (ENT), Painting, Pali And Buddhist Studies, Panchkarma, Pathology, Pediatrics, Pediatrics Surgery, Persian, Pharmacology, Philosophy and Religion, Physical Education, Physics, Physiology, Plant Physiology, Plastic Arts, Plastic Surgery, Political Science, Prasuti Tantra, Psychiatry, Psychology, Rachana Sharir, Radio-diagnosis and Imaging, Radiotherapy & Radiation Medicine, Rasa Shastra, Sahitya, Samhita And Sanskrit, Sangyaharan, Sanskrit, School of Biotechnology, Shalakya Tantra, Shalya Tantra, Siddhant Darshan, Sociology, Soil Science and Agril Chemistry, Statistics, Surgical Oncology, Swasthavritta & Yoga, TB & Respiratory Diseases, Telugu, Urdu, Urology, Vaidic Darshan, Veda, Veterinary Anatomy, Veterinary Animal Husbandry & Extension Education, Veterinary Gynecology & Obstetrics, Veterinary Medicine, Veterinary Microbiology, Veterinary Parasitology, Veterinary Pathology, Veterinary Pharmacology And Toxicology, Veterinary Physiology & Biochemistry, Veterinary Public Health & Epidemiology, Veterinary Surgery And Radiology, Vikriti Vigyan, Vocal Music, Vyakarana, Zoology.
- Heads of departments are not shown on the A to Z list or on the sampled department home page; they would have to be copied from each department's people/faculty tab by hand, and the department list should be checked against the Directors and Deans page since a few A to Z entries may be centres rather than departments.

## Overall 14. Manipal Academy of Higher Education (gaps)
Official site: https://www.manipal.edu/

- No head email for 55 of 55: Anaesthesiology (KMC Manipal), Anatomy (KMC Manipal), Biochemistry (KMC Manipal), Cardiology (KMC Manipal), Cardiovascular & Thoracic Surgery (KMC Manipal), Community Medicine (KMC Manipal), Critical Care (KMC Manipal), Dermatology, Venereology and Leprosy (KMC Manipal), Emergency Medicine (KMC Manipal), Endocrinology (KMC Manipal), Forensic Medicine and Toxicology (KMC Manipal), Medical Gastroenterology (KMC Manipal), Hand Surgery (KMC Manipal), Head & Neck Surgery (KMC Manipal), Hospital Administration (KMC Manipal), Immunohaematology & Blood Transfusion (KMC Manipal), Infectious Diseases (KMC Manipal), Medical Education (KMC Manipal), Medical Genetics (KMC Manipal), Medical Oncology (KMC Manipal), General Medicine (KMC Manipal), Microbiology (KMC Manipal), Neonatology (KMC Manipal), Nephrology (KMC Manipal), Neurology (KMC Manipal), Neurosurgery (KMC Manipal), Nuclear Medicine (KMC Manipal), Obstetrics & Gynaecology (KMC Manipal), Ophthalmology (KMC Manipal), Orthopaedics (KMC Manipal), Otorhinolaryngology (KMC Manipal), Paediatric Orthopaedics (KMC Manipal), Paediatric Surgery (KMC Manipal), Paediatrics (KMC Manipal), Palliative Medicine and Supportive Care (KMC Manipal), Pathology (KMC Manipal), Paediatric Oncology (KMC Manipal), Pharmacology (KMC Manipal), Physiology (KMC Manipal), Plastic and Reconstructive Surgery (KMC Manipal), Psychiatry (KMC Manipal), Radio Diagnosis (KMC Manipal), Radiation Oncology (KMC Manipal), Respiratory Medicine (KMC Manipal), Reproductive Medicine & Surgery (KMC Manipal), General Surgery (KMC Manipal), Surgical Oncology (KMC Manipal), Urology (KMC Manipal), Reproductive Science (KMC Manipal), Department of Integrated Research (KMC Manipal), School of Computer Engineering (MIT Manipal), School of Civil and Chemical Engineering (MIT Manipal), School of Electrical Engineering (MIT Manipal), School of Mechanical Engineering (MIT Manipal), School of Basic Sciences, Humanities & Management (MIT Manipal).
- Heads for the remaining 48 KMC departments and the MIT schools appear only as the first faculty card on each department page (www.manipal.edu/academics/departments/...); open each page to copy them, and no emails are shown there.
- Pages used: https://www.manipal.edu/academics/departments/anatomy-kmc-manipal , https://www.manipal.edu/faculty?type=health-sciences&institute=kmc-manipal

## Overall 15. University of Delhi (gaps)
Official site: https://www.du.ac.in/

- No head email for 48 of 80: Education, Sanskrit, Slavonic & Finno-Ugrian Studies, Urdu, Physical Education & Sports Sciences, Plant Molecular Biology, Business Management & Industrial Administration, Geology, Home Science, Nursing, Pharmacy, Zoology, Computer Engineering, Electrical Engineering, Electronics & Communication Engineering, Operational Research, Statistics, Adult, Continuing Education & Extension, African Studies, Delhi School of Journalism, East Asian Studies, Geography, History, Social Work, Sociology, Distance & Continuing Education, Ayurvedic & Unani Medicine, Homeopathic Medicine, Anatomy, Medical Bio-Chemistry, Community Medicine, Dermatology, Venereology & Leprosy, Dental Sciences, Forensic Medicine, Obstetrics & Gyanaecology, Medicine, Medical Microbiology, Opthalmology, Orthopaedics, Otolaryngology, Paediatrics, Pathology, Pharmacology, Physiology, Psychiatry, Pulmonary Medicine, Radiology, Radiotherapy, Radiodiagnosis & Radiation Medicine, Surgery.
- About 46 departments have no head recorded, and heads from the central page's cards are undated and sometimes conflict (Business Economics, Germanic & Romance Studies, Law), so they should be checked on each department page.
- Finance and Business Economics: Central page has two cards: Prof. Vijay Kumar Kaul and Prof. Amitabh Gupta; email is a gmail address.
- Commerce; Physics & Astrophysics; Computer Science; Mathematics; Economics; Political Science: Email is the address shown on the page; its mailto link points to adminblock@du.ac.in instead.
- Law: Central page also has a Faculty of Law card naming Prof. (Dr.) Vandana as Head; check which is current.
- Arabic: Some cards give gmail addresses (departmentofarabicdu@gmail.com, mnkhandu@gmail.com) instead. Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Buddhist Studies; Hindi; Library & Information Science; Linguistics; Indian Languages and Literary Studies; Persian; Punjabi; English; Biochemistry; Biophysics; Electronic Science; Genetics; Microbiology; Fine Arts; Anthropology; Botany; Chemistry; Environmental Studies: Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Germanic & Romance Studies: Some cards on the central page name Prof. Kusum Agarwal as Head instead.
- Philosophy: Card address reads Faculty of Arts, Room No. 11; matched to Philosophy by its email. Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Psychology: Email domain is spelled 'psychlogy' on the page. Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Music: Email is the Dean of Music address. Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Distance & Continuing Education: Card shows only the generic adminblock@du.ac.in link. Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Anaesthesiology & Critical Care: Emails are personal yahoo/gmail addresses that look like someone else's (Usha), not the named head's.
- Anatomy; Medical Bio-Chemistry: Department is at Lady Hardinge Medical College. Head read from the central departments page, whose cards repeat and are not dated; may be out of date.
- Pages used: https://www.du.ac.in/index.php?page=department-of-commerce , https://www.du.ac.in/index.php?page=department-of-computer-science , https://www.du.ac.in/index.php?page=department-of-economics

## Overall 20. Homi Bhabha National Institute (missing)
Official site: http://www.hbni.ac.in/

- Nothing could be read: site_unreachable.
- hbni.ac.in did not answer from the cloud browser; open hbni.ac.in/dean_academics.html from a normal connection to copy the discipline-wise Deans at each constituent institution.

## Overall 24. Indian Agricultural Research Institute (check)
Official site: https://www.iari.res.in

- Several heads are listed only with personal gmail/yahoo/rediffmail addresses; check whether official head_xxx@iari.res.in addresses should be preferred.
- Agricultural Extension: The directory also shows the handle head_exten with no domain; only the gmail address is given in full.
- Agronomy; Plant Pathology; Food Science and Post Harvest Technology: Only a gmail address is listed for the head.
- Entomology: Only a personal rediffmail address is listed for the head.
- Floriculture and Landscaping; Genetics: Only a personal yahoo address is listed for the head.
- Microbiology: The directory also prints head_micro@iari.res.in.com, which looks like a typo, so it was left out.
- Vegetable Science: Acting head; only a gmail address is listed.
- Pages used: https://www.iari.res.in/files/Revised_ICAR-IARI_Directory_2026_08062026.pdf

## Overall 33. Post Graduate Institute of Medical Education and Research (gaps)
Official site: https://pgimer.edu.in

- No head email for 53 of 53: Anaesthesia, Anatomy, Biochemistry, Biophysics, Biostatistics, Cardiology, Cardiovascular & Thoracic Surgery, Community Medicine, Cytology and Gynaecological Pathology, Clinical Photography, Clinical Haematology, Dermatology Venereology Leprosy, Dietetics, Endocrinology, Experimental Medicine and Biotechnology, Forensic Medicine, Gastroenterology, GI Surgery, HPB and Liver Transplantation, General Surgery, Haematology, Hepatology, Histopathology, Hospital Administration, Immunopathology, Internal Medicine, Medical Microbiology, Medical Parasitology, National Institute of Nursing Education, Nephrology, Neurology, Neuro-Surgery, National Institute of Paramedical Science (NIPS), Nuclear Medicine, Obstetrics & Gynaecology, Opthalmology, Oral Health Sciences, Orthopaedics, Otolaryngology, Paediatric Medicine, Paediatric Surgery, Pharmacology, Physical & Rehabilitation Medicine, Plastic Surgery, Psychiatry, Pulmonary Medicine, Radio Diagnosis & Imaging, Radiotherapy, Renal Transplant Surgery, Telemedicine, Transfusion Medicine, Translational & Regenerative Medicine (Stem Cell), Urology, Virology.
- The heads directory is undated and some names look old (for example Prof. Vivek Lal listed for Neurology), so heads should be checked; no head emails were found.
- Anaesthesia; Anatomy; Biochemistry; Biophysics; Biostatistics; Cardiology; Cardiovascular & Thoracic Surgery; Community Medicine; Cytology and Gynaecological Pathology; Clinical Photography; Clinical Haematology; Dermatology Venereology Leprosy; Dietetics; Endocrinology; Experimental Medicine and Biotechnology; Forensic Medicine; Gastroenterology; General Surgery; Haematology; Hepatology; Histopathology; Hospital Administration; Immunopathology; Internal Medicine; Medical Microbiology; Medical Parasitology; National Institute of Nursing Education; Nephrology; Neurology; Neuro-Surgery; National Institute of Paramedical Science (NIPS); Nuclear Medicine; Obstetrics & Gynaecology; Opthalmology; Oral Health Sciences; Orthopaedics; Otolaryngology; Paediatric Medicine; Paediatric Surgery; Pharmacology; Physical & Rehabilitation Medicine; Plastic Surgery; Psychiatry; Pulmonary Medicine; Radio Diagnosis & Imaging; Radiotherapy; Renal Transplant Surgery; Telemedicine; Transfusion Medicine; Translational & Regenerative Medicine (Stem Cell); Urology; Virology: The directory of heads carries no date; this head may be out of date.
- Pages used: https://pgimer.edu.in/PGIMER_PORTAL/PGIMERPORTAL/GlobalPages/JSP/Page_Data.jsp?dep_id=5662

## Overall 38. JSS Academy of Higher Education and Research (gaps)
Official site: https://jssuni.edu.in

- No head email for 63 of 63: Anaesthesiology (JSS Medical College), Anatomy (JSS Medical College), Biochemistry (JSS Medical College), Critical Care Medicine (JSS Medical College), Clinical Psychology (JSS Medical College), Community Medicine (JSS Medical College), Dermatology, Venereology & Leprosy (JSS Medical College), Emergency Medicine (JSS Medical College), Forensic Medicine (JSS Medical College), General Medicine (JSS Medical College), General Surgery (JSS Medical College), Geriatrics (JSS Medical College), Hospital Administration (JSS Medical College), Medical Genetics (JSS Medical College), Microbiology (JSS Medical College), Obstetrics & Gynaecology (JSS Medical College), Ophthalmology (JSS Medical College), Orthopaedics (JSS Medical College), Occupational Therapy (JSS Medical College), Oto-Rhino-laryngology (ENT) (JSS Medical College), Physical Medicine and Rehabilitation (JSS Medical College), Paediatrics (JSS Medical College), Pathology (JSS Medical College), Pharmacology (JSS Medical College), Physiology (JSS Medical College), Psychiatry (JSS Medical College), Radio-Diagnosis (JSS Medical College), Respiratory Medicine (JSS Medical College), Super Speciality - C.T.V.S (JSS Medical College), Super Speciality - Cardiac Anaesthesiology (JSS Medical College), Super Speciality - Cardiology (JSS Medical College), Super Speciality - Endocrinology (JSS Medical College), Super Speciality - Medical Gastroenterology (JSS Medical College), Super Speciality - Medical Oncology (JSS Medical College), Super Speciality - Nephrology (JSS Medical College), Super Speciality - Neuro Surgery (JSS Medical College), Super Speciality - Neurology (JSS Medical College), Super Speciality - Paediatric Surgery (JSS Medical College), Super Speciality - Plastic & Reconstructive Surgery (JSS Medical College), Super Speciality - Clinical Immunology & Rheumatology (JSS Medical College), Super Speciality - Surgical Gastroenterology (JSS Medical College), Super Speciality - Surgical Oncology (JSS Medical College), Super Speciality - Urology (JSS Medical College), Oral Medicine & Radiology (JSS Dental College & Hospital), Pediatric & Preventive Dentistry (JSS Dental College & Hospital), Oral & Maxillofacial Surgery (JSS Dental College & Hospital), Conservative Dentistry & Endodontics (JSS Dental College & Hospital), Public Health Dentistry (JSS Dental College & Hospital), Periodontology (JSS Dental College & Hospital), Prosthodontics & Crown & Bridge (JSS Dental College & Hospital), Orthodontics & Dentofacial Orthopedics (JSS Dental College & Hospital), Oral Pathology & Microbiology (JSS Dental College & Hospital), Pharmaceutics (JSS College of Pharmacy, Mysuru), Pharmaceutical Chemistry (JSS College of Pharmacy, Mysuru), Pharmacology (JSS College of Pharmacy, Mysuru), Pharmacy Practice (JSS College of Pharmacy, Mysuru), Pharmacognosy (JSS College of Pharmacy, Mysuru), Health System Management Studies, Biotechnology & Bioinformatics (School of Life Sciences), Nutrition and Dietetics (School of Life Sciences), Environmental Sciences (School of Life Sciences), Microbiology (School of Life Sciences), Yoga (School of Life Sciences).
- Most department heads are not published on the site; JSS College of Pharmacy Ooty and the Faculty of Allied Health departments are not included.
- Community Medicine (JSS Medical College); General Surgery (JSS Medical College); Pathology (JSS Medical College); Super Speciality - Medical Gastroenterology (JSS Medical College); Super Speciality - Nephrology (JSS Medical College); Super Speciality - Neuro Surgery (JSS Medical College); Super Speciality - Plastic & Reconstructive Surgery (JSS Medical College); Super Speciality - Clinical Immunology & Rheumatology (JSS Medical College); Super Speciality - Surgical Gastroenterology (JSS Medical College); Super Speciality - Urology (JSS Medical College); Prosthodontics & Crown & Bridge (JSS Dental College & Hospital): Head read from the university Authorities page (membership of statutory bodies), not from the department page; no email shown.
- Health System Management Studies: Head read from the university Authorities page; no email shown.
- Biotechnology & Bioinformatics (School of Life Sciences); Nutrition and Dietetics (School of Life Sciences); Environmental Sciences (School of Life Sciences); Microbiology (School of Life Sciences); Yoga (School of Life Sciences): Listed on the Authorities page as Coordinator of the department, not as Head; no email shown.
- Pages used: https://jssuni.edu.in/jssaher/jssaher-about-us/jssaher-authorities-home.html

## Overall 41. Andhra University (gaps)
Official site: https://www.andhrauniversity.edu.in

- No head email for 40 of 41: Anthropology (College of Arts & Commerce), Commerce & Management Studies (College of Arts & Commerce), Economics (College of Arts & Commerce), Education (College of Arts & Commerce), English (College of Arts & Commerce), Fine Arts (College of Arts & Commerce), Foreign Languages (College of Arts & Commerce), Hindi (College of Arts & Commerce), History and Archaeology (College of Arts & Commerce), Journalism and Mass Communication (College of Arts & Commerce), Library and Information Science (College of Arts & Commerce), Music & Dance (College of Arts & Commerce), Philosophy & Religious Studies (College of Arts & Commerce), Physical Education & Sports Sciences (College of Arts & Commerce), Political Science & Public Administration (College of Arts & Commerce), Sanskrit (College of Arts & Commerce), Social Work (College of Arts & Commerce), Telugu (College of Arts & Commerce), Theatre Arts (College of Arts & Commerce), Yoga and Consciousness (College of Arts & Commerce), Applied Mathematics (College of Science & Technology), Biochemistry (College of Science & Technology), Biotechnology (College of Science & Technology), Botany (College of Science & Technology), Chemistry (College of Science & Technology), Environmental Sciences (College of Science & Technology), Food, Nutrition & Dietetics (College of Science & Technology), Geography (College of Science & Technology), Geology (College of Science & Technology), Geophysics (College of Science & Technology), Human Genetics (College of Science & Technology), Mathematics (College of Science & Technology), Meteorology & Oceanography (College of Science & Technology), Microbiology (College of Science & Technology), Nuclear Physics (College of Science & Technology), Physics (College of Science & Technology), Psychology & Parapsychology (College of Science & Technology), Petroleum Exploration (College of Science & Technology), Statistics (College of Science & Technology), Zoology (College of Science & Technology).
- Heads are on each department page and in the telephone directory PDF of 05-12-2024, which could not be fetched; Engineering, Law, Pharmacy and other college departments still need adding.
- Pages used: https://andhrauniversity.edu.in/college/college-of-arts-and-commerce/departments/sociology.html

## Overall 42. Kerala University (gaps)
Official site: https://keralauniversity.ac.in/

- No head email for 3 of 43: Aquatic Biology and Fisheries, Computational Biology and Bioinformatics, Nanoscience and Nanotechnology.
- The Department Heads page carries no date (footer says 2020) and many heads' emails are gmail or yahoo; check currency of heads and fill the three departments without heads.
- Archaeology; Botany; Chemistry; Communication and Journalism; Demography; Education; Geology; Hindi; History; Law; Library and Information Science; Malayalam; Mathematics; Music; Political Science; Russian; Statistics; Tamil; Zoology; Institute of English; Oriental Research Institute and Manuscripts Library: Email is a personal webmail address, not a university address.
- Aquatic Biology and Fisheries; Computational Biology and Bioinformatics; Nanoscience and Nanotechnology: Listed on the Schools page but not on the Department Heads page.
- Pages used: https://keralauniversity.ac.in/department-heads

## Overall 43. Jawaharlal Institute of Post Graduate Medical Education & Research (gaps)
Official site: https://jipmer.edu.in

- No head email for 44 of 44: Anatomy, Physiology, Biochemistry, Pathology, Pharmacology, Microbiology, Forensic Medicine and Toxicology, Preventive and Social Medicine, Medical Education, Biostatistics, Clinical Pharmacology, Transfusion Medicine, Medicine, Surgery, Obstetrics and Gynaecology, Paediatrics, Neonatology, Ophthalmology, ENT, Orthopaedic Surgery, Anaesthesiology & Critical Care, Dentistry, Dermatology & STD, Psychiatry, Pulmonary Medicine, Radiodiagnosis, Radiation Oncology, Nuclear Medicine, Emergency Medicine & Trauma, Physical Medicine and Rehabilitation (PMR), Cardiology, Cardiothoracic & Vascular Surgery, Clinical Immunology, Endocrinology, Medical Gastroenterology, Medical Oncology, Nephrology, Neurology, Neurosurgery, Paediatric Surgery, Plastic Surgery, Surgical Oncology, Urology, College of Nursing.
- Head emails are not on the faculty list or profile pages; departments that have no row marked Head on the faculty list (for example Surgical Gastroenterology or Hospital Administration, if they exist) would be missing.
- Neonatology: Listed as Professor & Head, Associate Dean (Research).
- Physical Medicine and Rehabilitation (PMR): Same head also named on the department's own administration page.
- Plastic Surgery: The listing names him Professor & Head of Plastic Surgery; he is also listed as Dean (Academic) on the Administration tab.
- College of Nursing: Head shown as Professor cum Principal (Ag.), not a department head title.
- Pages used: https://jipmer.edu.in/about-us/organization?qt-organisation=4

## Overall 47. Calcutta University (gaps)
Official site: https://www.caluniv.ac.in

- No head email for 84 of 88: Agricultural Chemistry & Soil Science, Agronomy, Genetics & Plant Breeding, Plant Physiology, Horticulture, Seed Science & Technology, Ancient Indian History & Culture, Arabic & Persian, Archaeology, Bengali Language and Literature, Buddhist Studies, Comparative Indian Language and Literature, English Language and Literature, French, Hindi, History, Islamic History and Culture, Languages, Linguistics, Museology, Pali, Philosophy, Political Science, Sanskrit, South and South East Asian Studies, Tamil Studies, Urdu, Business Management, Commerce, Education, Journalism & Mass Communication, Library and Information Science, Applied Optics & Photonics, Applied Physics, Instrumentation Engineering, Applied Physics, Polymer Science and Technology, Chemical Engineering, Radio Physics and Electronics, Chemical Technology, Jute and Fibre Technology, Electronic Science, Home Science, Performing Arts and Music, Law, Anthropology, Applied Mathematics, Applied Psychology, Atmospheric Science, Bio-Chemistry, Bio-Physics, Molecular Biology and Bioinformatics, Biotechnology and Dr. B. C. Guha Centre for Genetic Engineering and Biotechnology, Botany, Environmental Science, Genetics, Geology, Geography, Marine Science, Microbiology, Physics, Physiology, Psychology, Pure Mathematics, Statistics, Zoology, S. N. Pradhan Centre for Neurosciences, A. K. Choudhury School of Information Technology, Clinical Psychology Centre of University of Calcutta, Women's Studies Research Centre, Centre for Urban Economic Studies, S. K. Mitra Centre for Space Environment, CPEPA-UGC Centre for Electrophysiology & Neuro-Imaging Studies including Mathematical Modeling, Centre for Translation and Literary Geography (CTLG), Gandhian Studies Centre, Peace Studies Research Centre, Centre for Research in Nanoscience and Nanotechnology, Centre for Social Sciences and Humanities, Centre for Studies in Book Publishing, Centre for Millimeter Wave Semiconductor Devices & Systems, Centre for Pakistan and West Asian Studies, Nehru Studies Centre, Centre for the Study of Social Exclusion and Inclusive Policy, Institute of Foreign Policy Studies, Centre for Pollination Studies, Centre for Horticultural Studies.
- Heads for most of the ~85 departments are only on each department's own faculty table and were not opened within the fetch budget; the four heads found list only gmail/yahoo addresses.
- Economics; Sociology; Computer Science & Engineering; Chemistry: Head's listed emails include a personal (non-institutional) address as shown on the official page.
- Physics: Department page was opened but names no Head.
- Pages used: https://www.caluniv.ac.in/academic/Chemistry.html , https://www.caluniv.ac.in/academic/Compsc.html , https://www.caluniv.ac.in/academic/Economics.html

## Overall 50. Cochin University of Science and Technology (gaps)
Official site: https://www.cusat.ac.in

- No head email for 1 of 32: Applied Economics.
- The Department of Applied Economics head has no email on the page; the list mixes principals and directors of schools/colleges with department heads.
- Centre for Integrated Studies; Cochin University College of Engineering, Kuttanad (CUCEK); Chemical Oceanography; Marine Biology, Microbiology and Biochemistry; Marine Geology and Geophysics; Inter University Centre for IPR Studies (IUCIPRS); International School of Photonics; Kunjali Marakkar School of Marine Engineering; School of Engineering; School of Legal Studies; School of Management Studies: Email is the unit's office or post address, not a personal one.
- English and Foreign Languages: Only a gmail address is listed for the head.
- Pages used: https://cusat.ac.in/office/hod

## Overall 52. Gauhati University (gaps)
Official site: https://gauhati.ac.in/

- No head email for 43 of 45: Arabic, Assamese, Bengali, Bodo, Communication and Journalism, Disabilities Studies, Economics, Education, English Language Teaching, Folklore Studies, Foreign Languages, Hindi, History, Library and Information Science, Linguistics, Modern Indian Languages and Literary Studies, Persian, Philosophy, Political Science, Psychology, Sanskrit, Sociology, Women's Studies, Anthropology, Botany, Environmental Science, Geography, Geological Sciences, Mathematics, Physics, Statistics, Zoology, Applied Sciences, Bioengineering and Technology, Biotechnology, Computer Science, Electronics and Communication Engineering, Electronics and Communication Technology, Information Technology, Instrumentation and USIC, Business Administration, Commerce, Law.
- Most heads come from an undated IQAC list that already disagrees with two department pages, so heads should be checked against each department page; no personal head emails were published.
- Arabic; Assamese; Bengali; Bodo; Communication and Journalism; Disabilities Studies; Economics; Education; English Language Teaching; Folklore Studies; Foreign Languages; Hindi; History; Library and Information Science; Linguistics; Modern Indian Languages and Literary Studies; Philosophy; Political Science; Psychology; Sanskrit; Sociology; Women's Studies; Anthropology; Botany; Environmental Science; Geography; Geological Sciences; Mathematics; Physics; Statistics; Zoology; Applied Sciences; Bioengineering and Technology; Biotechnology; Computer Science; Electronics and Communication Engineering; Electronics and Communication Technology; Information Technology; Instrumentation and USIC; Business Administration; Commerce; Law: Head taken from the undated IQAC DQAC list, which looks older than the department pages (Chemistry and English heads there differ); check the department page.
- English: Same page's About section names Professor Anjali Daimari as Head, and the IQAC DQAC list names Prof Bibhash Choudhury; email is the department's general address.
- Persian: Listed in the IQAC DQAC page with no Head marked.
- Chemistry: IQAC DQAC list names Prof Chitrani Medhi; email is the department's general address.
- Pages used: https://gauhati.ac.in/academic/arts/english , https://gauhati.ac.in/index.php/academic/science/chemistry , https://iqac.gauhati.ac.in/naac/dqac

## Overall 53. Osmania University (gaps)
Official site: https://www.osmania.ac.in

- No head email for 57 of 57: A.I.H.C.& A, Arabic, English, French, German, Hindi, Islamic Studies, Kannada, Linguistics, Marathi, Persian, Philosophy, Russian, Sanskrit, Tamil, Telugu, Theatre Arts, Urdu, Communication & Journalism, Economics, History, Library & Information Science, Political Science, Public Administration, Psychology, Sociology, Business Management, Commerce, Education, Lifelong Learning, Physical Education, Bio-Medical Engineering, Civil Engineering, Computer Sc. & Engg., Electrical Engineering, E.C.E., Mechanical Engineering, Mining Engineering, Law, Astronomy, Applied Geo-Chemistry, Bio-Chemistry, Botany, Chemistry, Genetics, Geography, Geology, Geophysics, Mathematics, Microbiology, Physics, Statistics, Zoology, Chemical Engineering, Food Technology, Textile Technology, Pharmacy.
- No head emails are published on the heads page, and the page is undated, so emails would need to come from individual department pages.
- A.I.H.C.& A; French; German; Urdu; Mining Engineering: Listed as an in-charge office holder, not a named person.
- Pages used: https://www.osmania.ac.in/dept-heads.php

## Overall 55. Indian Institute of Science Education and Research, Pune (gaps)
Official site: https://www.iiserpune.ac.in

- No head email for 7 of 7: Biology, Chemistry, Data Science, Earth and Climate Science, Humanities and Social Sciences, Mathematics, Physics.
- Chairs' emails are not shown on the pages read; they may be on individual faculty profile pages.
- Pages used: https://www.iiserpune.ac.in/about-us/internal-leadership

## Overall 59. University of Kashmir (gaps)
Official site: https://uok.edu.in

- No head email for 47 of 48: Computer Science, Food Science & Technology, Institute of Home Science, Pharmaceutical Science, Biochemistry, Bioresources, Biotechnology, Botany, Clinical Biochemistry, Microbiology, Nanotechnology, Zoology, Education, Psychology, Law, History, Library and Information Science, Media Education Research Center, Political Science, Shah-i-Hamdan Institute of Islamic Studies, Social Work, Sociology, UNESCO Madanjeet Singh Institute of Kashmir Studies, Arabic, English, Foreign Languages, Hindi, Institute of Music and Fine Arts, Kashmiri, Linguistics, Persian, Philosophy, Sanskrit, Urdu, Commerce, Economics, Management Studies, Tourism, Hospitality & Leisure Studies, Environmental Science, Geography & Disaster Management, Geoinformatics, Geology, Institute of Technology, Zakura, Chemistry, Mathematics, Physics, Statistics.
- Heads are only on each department's own subdomain (HOD or contact pages); 47 departments still need the head filled in, and the medical, dental and Unani school departments are missing.
- Electronics & Instrumentation Technology: The email is the department's general address; no personal email is shown for the head.
- Biochemistry: The contact page shows hodbiochemistry@kashmiruniversity.ac.in but names no head, so hod was left null.
- English: The contact page does not name the head; it lists english@kashmiruniversity.ac.in and a faculty address, so hod was left null.
- Pages used: https://electronics.uok.edu.in/Main/ViewPage.aspx?Page=HOD

## Overall 60. National Institute of Mental Health & Neuro Sciences, Bangalore (gaps)
Official site: https://www.nimhans.ac.in/

- No head email for 37 of 37: Basic Neurosciences (Virtual Department), Biophysics, Biostatistics, Child & Adolescent Psychiatry, Clinical Neurosciences, Clinical Psychology, Clinical Psychopharmacology and Neurotoxicology, College of Nursing, Epidemiology, EVRI Lab, Human Genetics, Integrative Medicine, Mental Health Education, Neuroanaesthesia and Neurocritical Care, Neurochemistry, Neuroimaging and Interventional Radiology, Neurological Rehabilitation, Neurology, Neuromicrobiology, Neuropathology, Neurophysiology, Neurosurgery, Neurovirology, NIMHANS Centre for Well Being, Nursing, Physiotherapy Centre, Psychiatric Rehabilitation Services (PRS), Psychiatric Social Work, Psychiatry, Psychosocial Support in Disaster Management, Service for Healthy Use of Technology, Speech Pathology & Audiology, Telemedicine Centre, Transfusion Medicine & Haematology, WHO Collaborating Centre for Injury Prevention and Safety Promotion, Centre for Addiction Medicine, OCD Clinic.
- Heads of departments are not shown on the site's own pages; the Statutory Requirements page links a 2026 Directory of officers and CPIO list hosted on a vendor domain (not nimhans.ac.in), which I did not use but which may list the heads.
- Psychiatry: Department page shows only general addresses psychiatry@nimhans.ac.in and psychiatry@nimhans.net, no head name.

## Overall 61. Bharathidasan University (gaps)
Official site: https://www.bdu.ac.in

- No head email for 37 of 37: Animal Science, Bharathidasan School of Management (BSM), Biochemistry, Bioinformatics, Biomedical Science, Biotechnology, Botany, Chemistry, Commerce and Financial Studies, Computer Science and Applications, Computer Engineering and Technology, Economics, Educational Technology, Education, English, Environmental Biotechnology, Environmental Science & Management, Geography, Geology, History, Library and Information Science, Lifelong Learning, Marine Biotechnology, Marine Science, Mathematics, Medical Physics, Microbiology, Non-Linear Dynamics, Physical Education & Yoga, Physics, Prose, Music & Drama, Remote Sensing, Sociology, Social Work, Statistics, Tamil Studies, Women's Studies.
- No head names were found; each department's contact.php page under bdu.ac.in/schools/ should hold the head, but those pages would not load for this run.
- Mathematics: Contact page shows only the title 'Professor & Head' with no name, and the department address mat@bdu.ac.in.

## Overall 64. Institute of Chemical Technology (missing)
Official site: https://www.ictmumbai.edu.in/

- Nothing could be read: fetch_refused.
- Site refused every fetch and showed a "verify you are human" check in the browser. Needs a full manual lookup.
- Site refuses automated fetches (likely bot protection); departments and heads need to be collected by hand in a normal browser.

## Overall 67. Indian Institute of Science Education and Research, Kolkata (gaps)
Official site: https://www.iiserkol.ac.in

- No head email for 1 of 7: Humanities and Social Sciences.
- The Humanities and Social Sciences department has no chair listed on the Administration page.
- Chemical Sciences; Computational and Data Sciences: Department site is linked from the IISER Kolkata departments page but sits off the iiserkol.ac.in domain.
- Humanities and Social Sciences: The administration page lists no chair for this department.
- Pages used: https://www.iiserkol.ac.in/web/about-us/administration

## Overall 68. University of Madras (gaps)
Official site: https://www.unom.ac.in/

- No head email for 7 of 73: Pharmacology and Environment Toxicology, Centre for the Endangered Languages, Anna Centre for Public Affairs, JBAS Centre for Islamic Studies, Centre for Infrastructural Management Studies, National Centre for Nanoscience and Nanotechnology, Centre for Stem Cell Research.
- Most head emails are personal webmail; several heads differ between the March 2026 Academic Council list and the 2026-27 directory (noted per department), and the Applied Geology email looks copied from Geology.
- Social Work: Academic Council list of 13.03.2026 names Dr. M. Srinivasan as Head I/C.
- Education: Academic Council list of 13.03.2026 names Dr. M. Ugin Rositta as Head I/C.
- Economics: Academic Council list of 13.03.2026 names Dr. S. Chinnammai.
- Indian Music: Academic Council list of 13.03.2026 names Dr. Rajshri Ramakrishna; second address is a department address.
- Journalism & Communication: Academic Council list of 13.03.2026 names Dr. T.R. Gopalakrishnan as Head I/C.
- Tamil Language: Academic Council list of 13.03.2026 names Dr. Y. Manikandan.
- Tamil Literature: Academic Council list of 13.03.2026 names Dr. G. Palani.
- Centre for Advanced Studies in Botany: Directory gives his designation as Director.
- Geology: Academic Council list of 13.03.2026 names Dr. P. Saravanan as Geology Head I/C.
- Applied Geology: The email printed under this head is the Geology head's address, likely a copy error in the directory.
- Geography: Academic Council list of 13.03.2026 names Dr. R. Jaganathan.
- Nuclear Physics: Last address is a department address.
- Zoology: Last two addresses are department addresses.
- Genetics: Academic Council list of 13.03.2026 names Dr. A.K. Munirajan for Genetics and Dr. B. Anandan for Pharmacology and Environment Toxicology.
- Pharmacology and Environment Toxicology: Directory 2026-27 lists this department with no head; head from Academic Council list of 13.03.2026.
- Pages used: https://www.unom.ac.in/webportal/uploads/announcements/UOM%20Directory%20of%20Information%202026-2027_20261005101604_56996.pdf , https://www.unom.ac.in/webportal/uploads/authorities/Academic_13032026.pdf

## Overall 69. Babasaheb Bhimrao Ambedkar University (gaps)
Official site: https://www.bbau.ac.in

- No head email for 1 of 37: Centre for the Study of Social Inclusion (CSSI).
- Most head emails are personal gmail/yahoo addresses, and the Physics and IT department pages name different heads from the central list.
- Biotechnology; Chemistry; Commerce; Computer Engineering; Computer Science; Economics; Education; Electrical Engineering; Environmental Microbiology; Environmental Science; Food & Nutrition; Geology; Hindi; History; Horticulture; Human Development and Family Studies; Law; Library & Information Science; Management Studies; Mass Communication & Journalism; Mathematics; Mechanical & Automobile Engineering; Pharmaceutical Sciences; Political Science; Psychology; Public Administration; Sanskrit and Vedic Studies; Sociology; Statistics; Yoga; Zoology: Email includes a personal gmail/yahoo/rediffmail address, as shown on the official heads page.
- Information Technology: The IT department page (https://bbau.ac.in/DeptIT.aspx) names Dr. Dhirendra Pandey as head instead; email includes a gmail address.
- Physics: The Physics department page (https://bbau.ac.in/DeptPhysics.aspx) names Prof. Bal Chandra Yadav as head instead; email is a yahoo address.
- Pages used: https://www.bbau.ac.in/HeadsofDepartment.aspx

## Overall 70. Indian Institute of Science Education and Research, Mohali (check)
Official site: https://www.iisermohali.ac.in

- Biological Sciences; Chemical Sciences; Earth & Environment Sciences; Humanities & Social Sciences; Mathematical Sciences; Physical Sciences: Email is the department head's role address (head<dept>@), not a personal one.
- Pages used: https://www.iisermohali.ac.in/institute

## Overall 71. Dr. D. Y. Patil Vidyapeeth (gaps)
Official site: https://dpu.edu.in

- No head email for 39 of 39: Anatomy, Physiology, Biochemistry, Pharmacology, Pathology, Microbiology, Forensic Medicine & Toxicology, Community Medicine, General Medicine, Paediatrics, Respiratory Medicine, Psychiatry, Dermatology, Venereology & Leprosy, General Surgery, Orthopaedics, Oto-Rhinolaryngology, Ophthalmology, Obstetrics & Gynaecology, Anaesthesiology, Radio-Diagnosis, Emergency Medicine, Urology, Neurosurgery, Nephrology, Neurology, Paediatric Surgery, Plastic Surgery, Cardio Thoracic and Vascular Surgery, Cardiology, Interventional Radiology, Critical Care Medicine, Medical Gastroenterology, Surgical Oncology, Surgical Gastroenterology, Medical Oncology, Geriatric Medicine, Endocrinology, Immunohematology & Blood Transfusion (IHBT), Clinical Immunology & Rheumatology.
- Heads for 38 medical departments still need reading from each department's Faculty page (no head emails are published there; department contact emails are hidden by Cloudflare email protection), and the other constituent institutes are not covered.
- Pages used: https://medical.dpu.edu.in/anatomy-faculty.aspx

## Overall 73. Alagappa University (gaps)
Official site: https://alagappauniversity.ac.in/

- No head email for 41 of 42: Tamil, English and Foreign Languages, Fine Arts, Women's Studies, Social Work, Economics and Rural Development, History, Library and Information Sciences, Politics and Public Administration, Theatre and Public Administration, Journalism and Mass Communication, Mathematics, Physics, Industrial Chemistry, Nano Science and Technology, Energy Science, Computer Applications, Computer Science, Computational Logistics, Biotechnology, Animal Health and Management, Bioelectronics and Biosensors, Bioinformatics, Botany, Microbiology, Biomedical Science, Oceanography & Coastal Area Studies, Geology, Fisheries Science, Education, Physical Education and Health Sciences, Lifelong Learning, Special Education and Rehabilitation Science, Alagappa Institute of Management, Logistics Management, International Business, Commerce, Corporate Secretaryship, Banking Management, Tourism and Hotel Management, Disaster Management.
- No head emails are published centrally; about 15 departments have no head listed on current pages and the department list comes from a 2022-2023 document (the university now says 45 departments).
- Fine Arts; Women's Studies; Economics and Rural Development: Head taken from the 2022-2023 department details document; may be out of date.
- Theatre and Public Administration: Name exactly as in the 2022-2023 index; may be a misprint.
- Nutrition and Dietetics: Email is the department's general address; head is shown as Professor & Head i/c.
- Alagappa Institute of Management: Listed as Professor and Director, not Head.
- Logistics Management: Faculty of Management dean-and-chairpersons page names Dr. V. A. Anand, Assistant Professor, as campus deputy director for this department.
- Pages used: https://alagappauniversity.ac.in/authorities/standing-committee , https://mail.alagappauniversity.ac.in/about/docs/2022_2023_department_details.pdf , https://www.alagappauniversity.ac.in/academics/faculty-of-science/school-of-biological-sciences/department-of-nutrition-and-dietetics

## Overall 75. Indian Institute of Science Education and Research, Bhopal (gaps)
Official site: https://www.iiserb.ac.in

- No head email for 9 of 10: Chemistry, Mathematics, Chemical Engineering, Humanities and Social Sciences, Physics, Earth and Environmental Sciences, Data Science and Engineering, Electrical Engg. and Computer Science, Economic Sciences.
- Biology head differs between the functionaries page and the department contact page, and 9 of 10 heads have no email on the pages read.
- Biological Sciences: Email is the HoD mailbox from the department's contact page (https://bio.iiserb.ac.in/contact), which names Prof. Himanshu Kumar as head instead of Prof. Vineet Kumar Sharma.
- Pages used: https://www.iiserb.ac.in/registraroffice/functionaries

## Overall 76. Bharathiar University (gaps)
Official site: https://b-u.ac.in

- No head email for 37 of 38: Applied Mathematics, Bharathiar School Of Management And Entrepreneur Development (BSMED), Biotechnology, Biochemistry, Botany, Bio-Informatics, Chemistry, Commerce, Computer Science, Computer Application, Communication And Media Studies, Electronics And Instrumentation, Economics, Educational Technology, Education, Extension, Career Guidance, And Student Welfare, English And Foreign Language, Environmental Science, History and Tourism, Human Genetics and Molecular Biology, Information Technology, Library & Information Science, Linguistics, Microbial - Biotechnology, Mathematics, Medical Physics, Nano Science And Technology, Physical Education, Psychology, Statistics, Social Work, Sociology and population studies, Tamil, Textiles and Apparel Design, Women's Studies, Zoology, Education(SDE).
- Most heads come from a December 2024 Senate list and may be outdated; HoD emails are likely on each department's Contact page (Physics shows a different head than the Deans page).
- Applied Mathematics; Biotechnology; Biochemistry; Bio-Informatics; Chemistry; Computer Science; Computer Application; Electronics And Instrumentation; Economics; Educational Technology; Extension, Career Guidance, And Student Welfare; Environmental Science; Human Genetics and Molecular Biology; Information Technology; Microbial - Biotechnology; Mathematics; Physical Education; Statistics; Social Work; Sociology and population studies; Tamil; Textiles and Apparel Design; Zoology: Head read from the Senate member list dated 05.12.2024, which may be out of date; no email shown.
- Communication And Media Studies; History and Tourism; Linguistics; Medical Physics: Listed as Head i/c (in-charge) in the Senate member list dated 05.12.2024, which may be out of date; no email shown.
- Nano Science And Technology: Senate list dated 05.12.2024 shows this person as Professor and Head, but the current Deans page lists the same person only as Professor of the department; head may have changed.
- Physics: Conflict: the Deans page and Senate list name Prof. Dr. K.Srinivasan as Professor & Head, but the department Contact page (https://b-u.ac.in/15/department-physics-contact-us) names Dr.L.Senthil Kumar as Professor & Head with hod.phy@buc.edu.in; the email is the HoD role address from the Contact page.
- Pages used: https://b-u.ac.in/149/deans , https://b-u.ac.in/sites/b-u.ac.in/files/Attachment/Senate_Member_List_09122024.pdf

## Overall 78. All India Institute of Medical Sciences, Rishikesh (gaps)
Official site: https://aiimsrishikesh.edu.in

- No head email for 36 of 36: Community & Family Medicine, Dentistry, E.N.T., Dermatology, Burn & Plastic Surgery, Cardiology, Cardiothoracic and Vascular Surgery, Endocrinology, General Medicine / Internal Medicine, Gastroenterology, Diagnostic & Interventional Radiology, Emergency Medicine, General Surgery, Geriatric Medicine, Nephrology, Nuclear Medicine, Orthopedics, Neurosurgery, Medical Oncology Hematology, Neonatology, Neurology, Ophthalmology (Eye), Obstetrics & Gynecology, Anaesthesiology, Pediatric Surgery, Pediatrics, Physical Medicine Rehabilitation, Pulmonary Medicine, Radiation Oncology, Surgical Gastroenterology, Surgical Oncology, Trauma Surgery, Urology, Psychiatry, Siddha (Ayush), Yoga & Naturopathy (Ayush).
- The site's HTML pages come back blank to both the cloud browser and WebFetch; heads and the non-clinical departments (Anatomy, Physiology, Biochemistry etc.) need to be copied by hand from aiimsrishikesh.edu.in in a normal browser.

## Overall 79. Mahatma Gandhi University, Kerala (gaps)
Official site: https://www.mgu.ac.in/

- No head email for 29 of 29: School of Behavioural Sciences, School of Biosciences, School of Chemical Sciences, School of Computer Sciences, School of Distance Education, School of Environmental Sciences, School of Gandhian Thought and Development Studies, School of International Relations and Politics, School of Indian Legal Thought, School of Letters, School of Management and Business Studies, School of Pure and Applied Physics, School of Pedagogical Sciences, School of Social Sciences, School of Tourism Studies, School of Physical Education and Sports Sciences, Department of Life Long Learning and Extension, School of Mathematics and Statistics, School of Artificial Intelligence and Robotics, School of Nanoscience and Nanotechnology, School of Energy Materials, School of Food Science and Technology, School of Data Analytics, School of Gender Studies, School of Polymer Science and Technology, Department of Geology, K.N. Raj School of Economics, Institute for Integrated Programmes and Research in Basic Sciences (IIRBS), Institute for Multidisciplinary Programmes in Social Sciences (IMPSS).
- No head emails are published on the central pages, and the newer schools (Mathematics and Statistics, AI and Robotics, Energy Materials, Food Science, Data Analytics, Gender Studies, Polymer Science, Geology, K.N. Raj School, IIRBS, IMPSS) have no head listed.
- School of Distance Education: Listed as Director in charge; he is also head of the School of Gandhian Thought and Development Studies.
- School of Physical Education and Sports Sciences: Listed with the designation 'Director of Physical Sciences'.
- Department of Life Long Learning and Extension: Held additionally by the head of the School of Indian Legal Thought.
- School of Nanoscience and Nanotechnology: Named as Director on the Schools page, not on the heads list.
- Pages used: https://www.mgu.ac.in/academics/schools-2-2/ , https://www.mgu.ac.in/administration/academic-leadership/

## Overall 81. Punjab Agricultural University (check)
Official site: https://www.pau.edu

- The faculty directory is undated and two Community Science heads show retirement dates in 2024-2025, so heads should be checked against current department pages.
- Agronomy; Climate Change & Agricultural Meteorology; Entomology; Extension Education; Food Science and Technology; Plant Breeding and Genetics; Plant Pathology; School of Agricultural Biotechnology; School of Organic Farming; Soil Science; Floriculture and Landscaping; Forestry and Natural Resources; Fruit Science; Vegetable Science; Electrical Engineering & Information Technology; Farm Machinery and Power Engineering; Processing and Food Engineering; Renewable Energy Engineering; Soil and Water Engineering; Agricultural Journalism, Language and Culture; Botany; Economics and Sociology; Mathematics, Statistics and Physics; Microbiology; School of Business Studies; Zoology; Apparel and Textile Science; Human Development and Family Studies; Resource Management and Consumer Science: Read from PAU's undated faculty directory PDF; may be out of date.
- Civil Engineering; Mechanical Engineering: Read from PAU's undated faculty directory PDF; may be out of date. The same head is shown for Civil and Mechanical Engineering.
- Biochemistry; Chemistry: Read from PAU's undated faculty directory PDF; may be out of date. The same head is shown for both Biochemistry and Chemistry.
- Extension Education & Communication Management; Food and Nutrition: The directory gives this head a retirement date in 2024-2025, so the entry is likely out of date.
- Pages used: https://pau.edu/content/downloads/pau_faculty_directory.pdf

## Overall 83. King George's Medical University (gaps)
Official site: https://www.kgmu.org

- No head email for 38 of 63: Centre for Advance Research (CFAR), Neurology, Nuclear Medicine, Nursing, Obstetrics & Gynecology, Ophthalmology, Oral Pathology, Oral & Maxillofacial Surgery, Oral Medicine & Radiology, Orthodontics & Dentofacial Orthopaedics, Orthopedic Surgery, Otorhinolaryngology & Head Neck Surgery, Paediatric and Preventive Dentistry, Paediatric Orthopaedics, Pathology, Pediatric Surgery, Pediatrics, Periodontology, Pharmacology, Physical Medicine & Rehabilitation, Physiology, Plastic & Reconstructive Surgery, Prosthodontics, Psychiatry, Public Health Dentistry, Pulmonary & Critical Care Medicine, Radiation Oncology, Radiodiagnosis, Respiratory Medicine, Sports Medicine / Sports Injury, Surgery, Surgical Gastroenterology, Surgical Oncology, Thoracic Surgery, Transfusion Medicine, Trauma Surgery, Urology, Vascular Surgery.
- Heads for Neurology through Vascular Surgery (38 departments) are not recorded because the All Faculty page text was cut off; they are likely on the same page or each department page.
- Anaesthesiology and Critical Care; Cardiovascular & Thoracic Surgery; Clinical Hematology; Clinical Immunology and Rheumatology; Emergency Medicine; Endocrine Surgery; Forensic Medicine & Toxicology; Medical Oncology; Medicine; Microbiology: Head's listed emails include a personal (non-institutional) address as shown on the official page.
- Cardiology: The page writes the address with a stray space (rishisethi@ kgmcindia.edu); space removed.
- Dermatology, Venereology & Leprosy: Email is shown as swastika.p@gamil.com, which looks like a typo for a gmail address; kept exactly as written.
- Gynaecological Oncology: Email is the department's address, not a personal one.
- Hospital Administration; Nephrology: Listed as Officiating Head. Email is a personal (non-institutional) address as shown.
- Medical Education: Listed gmail address appears to belong to an Obstetrics & Gynaecology role rather than Medical Education.
- Medical Endocrinology: Listed as Officiating Head; same person is Head of Medicine. Email is a personal (non-institutional) address as shown.
- Medical Gastroenterology: Listed as Officiating Head.
- Pages used: https://www.kgmu.org/allfaculty.php

## Overall 84. Datta Meghe Institute of Higher Education and Research (gaps)
Official site: https://dmimsu.edu.in

- No head email for 32 of 32: Anatomy, Physiology, Biochemistry, Pathology, Pharmacology, Microbiology, Forensic Medicine, Community Medicine, General Medicine, Dermatology, Venerology & Leprosy, Psychiatry, Respiratory Medicine, General Surgery, Orthopaedics, Radiodiagnosis, ENT, Ophthalmology, Anaesthesiology, Obstetrics and Gynaecology, Paediatrics, Neuro Surgery, Cardialogy, Medical Gastroenterology, Emergency Medicine, Interventional Radiology, Critical Care, Neonatology, Surgical Oncology, Nephrology, Neurology, Medical Oncology, Urology/Genitourinary Surgery.
- The JNMC staff page carries statistics only up to 2021-22 and no update date, so the heads may be out of date; no head emails are published.
- Pages used: https://dmimsu.edu.in/staff-depts

## Overall 85. Shiv Nadar University (gaps)
Official site: https://snu.edu.in/home/

- No head email for 18 of 18: Civil Engineering, Mechanical Engineering, Computer Science and Engineering, Chemical Engineering, Electrical Engineering, Chemistry, Life Sciences, Mathematics, Physics, Art, Media and Performance, Design, Economics, English, History and Archaeology, International Relations and Governance Studies, Sociology, Rural Management, School of Management and Entrepreneurship.
- Heads of the remaining 14 departments are shown on their own department pages but were not opened within the fetch budget; no head emails are published.
- Rural Management: Listed as the M.A. in Rural Management programme under the humanities school.
- School of Management and Entrepreneurship: The school is organised by programmes (UG, graduate, doctoral, case center) rather than departments.
- Pages used: https://snu.edu.in/schools/school-of-engineering/departments/department-of-computer-science-and-engineering/ , https://snu.edu.in/schools/school-of-humanities-and-social-sciences/departments/department-of-economics/ , https://snu.edu.in/schools/school-of-humanities-and-social-sciences/departments/department-of-sociology/

## Overall 87. University of Jammu (check)
Official site: https://www.jammuuniversity.ac.in

- Most head emails on the official page are personal gmail/yahoo/rediffmail addresses, and the Sanskrit email looks like someone else's, so these should be checked before use.
- Buddhist Studies; Urdu: Email includes a free-mail address (gmail/yahoo/rediffmail/hotmail), though it is the one the official heads page shows. Same head and email listed for both Buddhist Studies and Urdu.
- Dogri; Punjabi: Email includes a free-mail address (gmail/yahoo/rediffmail/hotmail), though it is the one the official heads page shows. Prof. Sucheta Pathania is listed as head of both Dogri and Punjabi.
- English; Hindi; Commerce; The Business School; SHTM; ICccR & HRM; Education; Directorate of Sports and Physical Education; Law Department; The Law School; Botany; Environmental Sciences; Zoology; Human Genetics; Computer Science and IT; Mathematics; Statistics; Chemistry; Geography; Remote Sensing; Home Science; Physics; Electronics; Economics; History; Political Science; Sociology; Strategic and Regional Studies; Life Long Learning; Philosophy; Media & Journalism: Email includes a free-mail address (gmail/yahoo/rediffmail/hotmail), though it is the one the official heads page shows.
- Sanskrit: Email (sushmadevigupta@gmail.com) does not match the head's name and may belong to someone else.
- Library and Information Science; Psychology: Email includes a free-mail address (gmail/yahoo/rediffmail/hotmail), though it is the one the official heads page shows. Same head and email listed for both Psychology and Library and Information Science.
- Pages used: https://www.jammuuniversity.ac.in/university/HOD

## Overall 88. Tamil Nadu Agricultural University (check)
Official site: https://www.tnau.ac.in

- Directory has no date inside (only in the file name), and some Coimbatore teaching departments (e.g. Biochemistry, Agricultural Statistics, English, Physical Education) were not found in it.
- Farm Machinery and Power Engineering (AEC&RI); Food Process Engineering (AEC&RI); Renewable Energy Engineering (AEC&RI); Physical Science & Information Technology (AEC&RI); Centre for Post Harvest Technology (AEC&RI); Soil and Water Conservation Engineering (AEC&RI); Cotton (CPBG); Forage Crops (CPBG); Millets (CPBG); Oilseeds (CPBG); Pulses (CPBG); Plant Genetic Resources (CPBG); Rice (CPBG); Genetics and Plant Breeding (CPBG); Agricultural Entomology (CPPS); Nematology (CPPS); Plant Pathology (CPPS); Plant Biotechnology (CPMB&B); Agricultural Extension and Rural Sociology (CARDS); Agricultural and Rural Management (CARDS); Agricultural Economics (CARDS); Agronomy (Directorate of Crop Management); Crop Physiology (Directorate of Crop Management); AgroClimate Research Centre (Directorate of Crop Management); Nammazhvar Organic Farming Research Centre (Directorate of Crop Management); Agricultural Microbiology (Directorate of Natural Resource Management); Environmental Sciences (Directorate of Natural Resource Management); Centre for Agricultural Nanotechnology (Directorate of Natural Resource Management); Soil Science & Agricultural Chemistry (Directorate of Natural Resource Management); Remote Sensing & GIS (Directorate of Natural Resource Management); Seed Science and Technology (Directorate of Natural Resource Management); Training Division (Directorate of Extension Education); Medicinal & Aromatic Crops (HC&RI Coimbatore); Floriculture, Landscaping and Architecture (HC&RI Coimbatore); Fruit Science (HC&RI Coimbatore); Spices & Plantation Crops (HC&RI Coimbatore); Vegetable Science (HC&RI Coimbatore): Email is the department's role address, not a personal one.
- Plant Molecular Biology & Bioinformatics (CPMB&B): Directory shows ioinformatics@tnau.ac.in, which may be a typo or extraction error for a bioinformatics address; kept as written.
- Veterinary & Animal Sciences (Directorate of Crop Management): Shown as Head in-charge (i/c), held by the Head of Agronomy with the Agronomy address.
- Pages used: https://agritech.tnau.ac.in/pdf/TNAU%20Telephone%20Directory%202026%2016.02.2026.pdf

## Overall 90. Bharath Institute of Higher Education & Research (gaps)
Official site: https://bharathuniv.ac.in

- No head email for 13 of 13: Architecture, Civil And Infrastructure Engineering, Mechanical Engineering, Computer Science Engineering, Information Technology, Electronics and Communication Engineering, Electrical & Engineering, Management and Commerce, Science and Humanities, Law, Arts and Science, School of Bio-Engineering, School of Agriculture.
- No head emails are published; the Aeronautical Engineering school has only a 'Dean Academics' listed and was left out, and the constituent medical colleges' departments are not covered.
- Computer Science Engineering: The School of Computing page spells the name Dr. S. Maruthuperumal (Professor & HOD, CSE).
- Information Technology: The School of Computing page lists Dr. P. Velayutham as Associate Professor and HOD (i/c).
- Electrical & Engineering: Department name is printed as 'Electrical & Engineering', probably Electrical & Electronics Engineering.
- Law: Listed under the HoD heading but without an HoD label.
- Arts and Science: Listed as 'HoD - BBA' within the Department of Arts and Science.
- School of Bio-Engineering; School of Agriculture: Head given is the Dean of the School; no separate HoD is listed.
- Pages used: https://bharathuniv.ac.in/Academic Council.php

## Overall 91. Savitribai Phule Pune University (gaps)
Official site: https://www.unipune.ac.in/

- No head email for 51 of 52: Electronic and Instrumentation Science, Mathematics, Environmental Sciences, Zoology, Biotechnology, Geography, Geology, Physics, Chemistry, Botany, Atmospheric and Space Sciences, Statistics, Computer Science, Media and Communication Studies, Interdisciplinary School of Health Sciences, School of Energy Studies, Interdisciplinary School of Scientific Computing, Institute of Bioinformatics and Biotechnology (IBB), Bioinformatics Centre, Centre for Information and Network Security (CINS), Centre for Modeling and Simulation, School of Basic Medical Sciences, Department of Technology, Commerce & Research Centre, Management Science, Marathi, Hindi, English, Sanskrit and Prakrit Languages, Pali and Buddhist Studies, Dr. Babasaheb Ambedkar Studies, Foreign Languages, Centre for Advanced Studies in Sanskrit, Economics, History, Philosophy, Anthropology, Psychology, Political Science, Sociology, Defence & Strategic Studies, Interdisciplinary School (Humanities and Social Science), Krantijyoti Savitribai Phule Women's Studies Centre, Lifelong Learning & Extension, Law, Centre for Social Sciences and Humanities (CSSH), Education & Extension, Physical Education, Centre for Performing Arts, Library & Information Science, Communication and Journalism.
- Heads for SPPU departments must be read from each department's own contact or faculty page; only Microbiology was done within the fetch budget, and some departments publish generic hod addresses (e.g. hodenglish@unipune.ac.in) without naming the head.
- Atmospheric and Space Sciences: Faculty page names Prof. P. Pradeep Kumar only as retired Senior Professor and Head of Dept; current head not shown.
- Microbiology: hodmicro@unipune.ac.in is the generic Head of the Department address.
- English: Contact page names no head; it shows only hodenglish@unipune.ac.in as the department email.
- Pages used: https://unipune.ac.in/dept/science/microbiology/microbio_webfiles/contact.htm

## Overall 92. Mumbai University (check)
Official site: https://mu.ac.in

- Head names are missing for 53 of 56 departments, though each has an official head or director mailbox noted in its doubt field; names need filling from department pages.
- Mumbai School of Economics & Public Policy; Civics & Politics; African Studies; Eurasian Studies; Sanskrit; Linguistics; English; Applied Psychology and Counseling Centre; Law; Mathematics; Statistics; German; French; Russian; Persian; Kannada; Gujrathi; Sindhi; Chemistry; Physics; Life Sciences; Geography; History; Music; Commerce; Arabic; Hindi; Marathi; Philosophy; Center for Central Eurasian Studies; Bio-Technology; Bio-Physics; Information Technology; Communication & Journalism; Computer Science; Academy of Theatre Art; Lokkala Academy; Physical Education; Pali; Extra-Mural Studies; Centre of Excellence in Maritime Studies (CEMS); Rajiv Gandhi Centre for Contemporary Studies; Rajiv Gandhi Centre for Contemporary Studies (M.S.W.); Centre for European Studies; Department of Lifelong Learning & Extension; Jamnalal Bajaj Institute of Management Studies; Garware Institute of Career and Education Development; Alkesh Dinesh Mody Institute of Financial Management Studies; National Institute of Nano-Sciences and Nano-Technology; University of Mumbai Law Academy (UMLA); Center for Distance and Online Education (CDOE); School of International Relations & Strategic Studies; School of Engineering & Applied Sciences (Kalyan Campus): Contact list gives the head mailbox but no head name.
- Sociology: Department page gives head@sociology.mu.ac.in, while the contact list gives sociologydept.head@mu.ac.in; the page also lists his own address bvbhosale@sociology.mu.ac.in.
- Urdu: Email is a gmail address, and the same page's former-heads list says Dr. Muizza (Kazi) Dalvi is head from 2019 till date; contact list head mailbox is urdudept.head@mu.ac.in.
- Pages used: https://mu.ac.in/contact-list , https://mu.ac.in/department-of-education , https://mu.ac.in/department-of-sociology

## Overall 94. Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir (gaps)
Official site: https://www.skuastkashmir.ac.in

- No head email for 14 of 14: Division of Vegetable Science, Division of Fruit Science, Division of Floriculture and Landscape Architecture, Division of Entomology, Division of Plant Pathology, Division of Fish Nutrition & Biochemistry, Division of Post-Harvest Technology (Fisheries), Division of Food Science & Technology, Division of Agrometeorology, Division of Soil Science, Division of Plant Biotechnology, Division of Genetics & Plant Breeding (Faculty of Agriculture), Division of Animal Nutrition, Division of Agricultural Engineering (now College of Agricultural Engineering and Technology).
- Only 14 divisions found (the site says the Faculty of Agriculture alone has nine major divisions, and there are seven faculties/colleges); no head names or emails were found on the pages read.
- Division of Agrometeorology: Written as 'Agrometrology' in the source document.

## Overall 100. All India Institute of Medical Sciences, Bhubaneswar (gaps)
Official site: https://aiimsbhubaneswar.nic.in

- No head email for 45 of 46: Anatomy, Anesthesiology and Critical Care, Ayush, Biochemistry, Burn & Plastic Surgery, Burn Centre, Cardiology, College of Nursing, Community Medicine & Family Medicine, CTVS, Dentistry, Dermatology, Endocrinology, Diabetes & Metabolism, ENT, Forensic Medicine & Toxicology, Gastroenterology, General Medicine, General Surgery, Hematology, Hospital Administration, Medical Oncology, Microbiology, Neonatology, Nephrology, Neurology, Neurosurgery, Nuclear Medicine, Obstetrics & Gynaecology, Ophthalmology, Orthopedics, Pathology with Laboratory Medicine, Pediatrics Surgery, Pharmacology, Physical Medicine & Rehabilitation, Physiology, Preventive Oncology, Psychiatry, Pulmonary Medicine & Critical Care, Radiation Oncology, Radiodiagnosis, Surgical Gastroenterology, Surgical Oncology, Transfusion Medicine & Blood Centre, Trauma & Emergency, Urology.
- Heads for the remaining 38 departments are on each department page (category_department/<name>/); department pages show no head emails.
- Pediatrics: Head and email read from the RTI designated-officers list (undated, uploaded 2026-06), not from the department page.
- Pages used: https://aiimsbhubaneswar.nic.in/category_department/anatomy/ , https://aiimsbhubaneswar.nic.in/category_department/biochemistry/ , https://aiimsbhubaneswar.nic.in/category_department/general-medicine/

## Overall 101-150: Acharya Nagarjuna University (missing)
Official site: https://www.nagarjunauniversity.ac.in

- Nothing could be read: The anu.ac.in address on record shows a suspended hosting account; nagarjunauniversity.ac.in is a JavaScript app that WebFetch cannot read, and the cloud browser was shown a page saying the request was blocked..
- Open nagarjunauniversity.ac.in in a normal browser and copy the university college departments and their heads; confirm whether acharyanagarjunauniversity.in is an official university domain.

## Overall 101-150: All India Institute of Medical Sciences Raipur (gaps)
Official site: https://www.aiimsraipur.edu.in/

- No head email for 42 of 43: Anatomy, Physiology, Biochemistry, Pharmacology, Microbiology, Pathology and Laboratory Medicine, Forensic Medicine and Toxicology, Community and Family Medicine, Transfusion Medicine and Blood Bank, General Surgery, Obstetrics and Gynaecology, Paediatrics, Orthopaedics, Ophthalmology, ENT (Otorhinolaryngology), Anaesthesiology, Dermatology, Psychiatry, Pulmonary Medicine and TB, Radio-Diagnosis, Radiotherapy (Radiation Oncology), Dentistry, Trauma and Emergency, Physical Medicine and Rehabilitation, Nuclear Medicine, Cardiology, Cardiothoracic and Vascular Surgery, Neurology, Neurosurgery, Nephrology, Urology, Neonatology, Paediatric Surgery, Endocrinology and Metabolism, Gastroenterology, Surgical Gastroenterology, Medical Oncology, Surgical Oncology, Clinical Haematology, Burns and Plastic Surgery, School of Public Health, Ayush (Ayurveda, Yoga and Naturopathy, Unani, Siddha, Homoeopathy).
- Heads of most departments are not marked on the public faculty pages; a person would need to check each department's page or the latest annual report for current heads.
- Anatomy; Physiology: Pre-clinical. The faculty list for this department marks no one as head and prints no emails.
- Biochemistry: Pre-clinical. Described as Professor and Head of Biochemistry on the Deans page, where she is also Dean (Academics); her Dean address dean@aiimsraipur.edu.in is on the contact page but is an office address.
- Pharmacology; Community and Family Medicine: Para-clinical. The faculty list for this department marks no one as head and prints no emails.
- Microbiology; Pathology and Laboratory Medicine; Forensic Medicine and Toxicology: Para-clinical. Head not identified on the pages read.
- Transfusion Medicine and Blood Bank; Orthopaedics; Ophthalmology; ENT (Otorhinolaryngology); Anaesthesiology; Dermatology; Psychiatry; Pulmonary Medicine and TB; Radio-Diagnosis; Radiotherapy (Radiation Oncology); Dentistry; Trauma and Emergency; Physical Medicine and Rehabilitation; Nuclear Medicine: Clinical. Head not identified on the pages read.
- General Medicine: Clinical. Marked Professor and Head on the faculty list.
- General Surgery; Obstetrics and Gynaecology; Paediatrics: Clinical. The faculty list for this department marks no one as head and prints no emails.
- Cardiology; Cardiothoracic and Vascular Surgery; Neurology; Neurosurgery; Nephrology; Urology; Neonatology; Paediatric Surgery; Endocrinology and Metabolism; Gastroenterology; Surgical Gastroenterology; Medical Oncology; Surgical Oncology; Clinical Haematology; Burns and Plastic Surgery: Super-specialty. Head not identified on the pages read.
- School of Public Health; Ayush (Ayurveda, Yoga and Naturopathy, Unani, Siddha, Homoeopathy): Other. Head not identified on the pages read.
- Pages used: https://www.aiimsraipur.edu.in/user/deans_and_associate_deans.php , https://www.aiimsraipur.edu.in/user/faculty-members.php?depart=General+Medicine

## Overall 101-150: All India Institute of Medical Sciences, Bhopal (missing)
Official site: https://aiimsbhopal.edu.in

- Nothing could be read: Official site did not answer: the cloud browser got a connection timeout and the fetch tool could not read the site's robots.txt; only a stored copy of the home page (no links) came back..
- Open aiimsbhopal.edu.in from a normal connection and copy the departments and heads from the Departments menu.

## Overall 101-150: All India Institute of Medical Sciences, Jodhpur (gaps)
Official site: https://aiimsjodhpur.edu.in

- No head email for 1 of 17: Surgical Gastroenterology.
- Open https://aiimsjodhpur.edu.in/departments.php when the site is up to fill the roughly 25 departments missing here (e.g. Anatomy, Pathology, Microbiology, Pharmacology, General Medicine, Paediatrics, Obstetrics and Gynaecology, Orthopaedics, ENT, Radiology) and to confirm the heads below are current.
- 8 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Biochemistry, Cardiothoracic and Vascular Surgery, Dentistry, Endocrinology, Paediatric Surgery, Physiology, Psychiatry, Urology.
- Printed with a likely typo on the official page, kept as printed: jhadk@aiimsjohdpur.edu.in.
- Anaesthesiology and Critical Care; Biochemistry; Cardiology; Cardiothoracic and Vascular Surgery; College of Nursing; Dentistry; Dermatology, Venereology and Leprology; Endocrinology; Neurology; Ophthalmology; Paediatric Surgery; Psychiatry; Surgical Gastroenterology; Urology: Read from a stored copy of the departments page of unknown date; live site was unreachable.
- General Surgery: Printed with a stray space inside the domain; space removed. Read from a stored copy of the departments page of unknown date; live site was unreachable.
- Neurosurgery: Domain printed as 'aiimsjohdpur', likely a typo for aiimsjodhpur; kept as printed. Read from a stored copy of the departments page of unknown date; live site was unreachable.
- Physiology: Printed as physiologyaiimsj[at]gmail[dot]com. Read from a stored copy of the departments page of unknown date; live site was unreachable.
- Pages used: https://aiimsjodhpur.edu.in/departments.php

## Overall 101-150: All India Institute of Medical Sciences, Patna (check)
Official site: https://aiimspatna.edu.in/

- Open each department page in a browser and expand the Faculty panel to find the Professor and Head; the Faculty page may also fill in with JavaScript. The emails here are department mailboxes.
- Anaesthesiology, Pain Medicine and Critical Care; Anatomy; Biochemistry; Burns and Plastic Surgery; Cardiology; Cardiothoracic Surgery; Clinical Haematology; College of Nursing; Community and Family Medicine; Dentistry; Dermatology; Emergency Medicine; ENT (Otorhinolaryngology); Forensic Medicine and Toxicology; Gastroenterology; General Medicine; General Surgery; Hospital Administration; Medical Education; Microbiology; Neonatology; Nephrology; Neurology; Neurosurgery; Nuclear Medicine; Obstetrics and Gynaecology; Ophthalmology; Orthopaedics; Pathology and Laboratory Medicine; Paediatrics; Paediatric Surgery; Pharmacology; Physical Medicine and Rehabilitation; Physiology; Psychiatry; Pulmonary Medicine; Radiodiagnosis; Radiation Oncology; Surgical Gastroenterology; Surgical Oncology; Transfusion Medicine and Blood Bank; Trauma and Emergency; Urology: Only the department's general contact email is published; head not named.
- Pages used: https://aiimspatna.edu.in/department

## Overall 101-150: Assam University (check)
Official site: https://www.aus.ac.in/

- The Who's Who list carries no date, so heads may have rotated; a spot check of a few department pages is worth doing. Mapping of role mailboxes to departments was done by department name (for example hod_ete for Electronics and Communication Engineering, hod_fa for Visual Arts).
- 26 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Agricultural Engineering, Applied Science and Humanities, Bengali, Biotechnology, Business Administration, Central Instrumentation Laboratory, Chemistry, Commerce, Computer Science, Earth Science, Ecology and Environmental Science, Education, Electronics and Communication Engineering, Hospitality and Tourism Management, Library and Information Science, Life Science and Bioinformatics, Mass Communication, Mathematics, Microbiology, Performing Arts, Political Science, Sanskrit, Sociology, Statistics, Urdu, Visual Arts.
- Urdu: Name printed as 'Dr. Jawaid Rahmani Jawaid (i/c)' on the page.
- Indian Comparative Literature; French / Foreign Languages: Head not named on the Who's Who page; only the official HOD mailbox is listed.
- Anthropology (Diphu Campus); Assamese (Diphu Campus); Commerce (Diphu Campus); English (Diphu Campus); Geography (Diphu Campus); Hindi (Diphu Campus); History (Diphu Campus); Life Science (Diphu Campus); Physics (Diphu Campus); Political Science (Diphu Campus): Diphu campus department; head not named, only the official HOD mailbox is listed.
- Pages used: https://www.aus.ac.in/official-webmail-ids-of-head-of-the-departments-of-assam-university/ , https://www.aus.ac.in/whos-who/

## Overall 101-150: Banasthali Vidyapith (missing)
Official site: http://www.banasthali.org/

- Nothing could be read: Official site did not respond: fetch could not read robots.txt on banasthali.org and banasthali.ac.in, and the browser got an upstream connection error.
- Open banasthali.org later when it is up. The Academic Council PDF (about-us/management/Academic_Council.pdf) likely names all heads, and each department has a contact_us page under lower-menu/faculties.

## Overall 101-150: Bangalore University (missing)
Official site: https://bangaloreuniversity.ac.in

- Nothing could be read: Official site did not answer: the fetch tool could not read its robots.txt and the cloud browser got a tunnel connection failure on both bangaloreuniversity.ac.in and www.bangaloreuniversity.ac.in..
- Open bangaloreuniversity.ac.in from a normal connection and copy the list of postgraduate departments and their chairpersons.

## Overall 101-150: Bharati Vidyapeeth (gaps)
Official site: https://www.bvuniversity.edu.in/

- No head email for 41 of 41: School for Skill Development and Allied Health Sciences, Pune, School of Physiotherapy, Pune, School of Photography, Pune, School of Optometry, Pune, College of Architecture, Pune, College of Ayurved, Pune, College of Engineering, Pune, College of Nursing, Pune, College of Physical Education, Pune, Dental College and Hospital, Pune, Homoeopathic Medical College, Pune, Institute of Environment Education and Research, Pune, Institute of Hotel Management and Catering Technology, Pune, Interactive Research School for Health Affairs, Pune, Medical College, Pune, Rajiv Gandhi Institute of Information Technology and Biotechnology, Pune, School of Visual Arts, Pune, School of Audiology and Speech Language Pathology, Pune, Centre for Health Management Studies and Research, Pune, School of Performing Arts, Pune, Institute of Management and Entrepreneurship Development, Pune, New Law College, Pune, Poona College of Pharmacy, Research and Development Centre in Pharmaceutical Sciences and Applied Chemistry, Pune, Social Sciences Centre (MSW), Pune, Yashwantrao Chavan Institute of Social Science Studies and Research, Pune, Yashwantrao Mohite College of Arts, Science and Commerce, Pune, Institute of Management and Research, New Delhi, Department of Law, New Delhi, College of Nursing, Navi Mumbai, Dental College and Hospital, Navi Mumbai, Department of Engineering and Technology, Navi Mumbai, Department of Management Studies, Navi Mumbai, Yashwantrao Mohite Institute of Management, Karad, College of Nursing, Sangli, Dental College and Hospital, Sangli, Medical College and Hospital, Sangli, School of Physiotherapy, Sangli, Institute of Management and Rural Development Administration, Sangli, Institute of Management, Kolhapur, Abhijit Kadam Institute of Management and Social Sciences, Solapur.
- Principal or director names and personal emails for each of the 41 institutes need to be taken from each institute's own About or Principal page (they load in a browser). Office emails are noted in the doubt field only.
- School for Skill Development and Allied Health Sciences, Pune; School of Physiotherapy, Pune; School of Photography, Pune; School of Visual Arts, Pune; Poona College of Pharmacy; Research and Development Centre in Pharmaceutical Sciences and Applied Chemistry, Pune; Department of Law, New Delhi; Department of Engineering and Technology, Navi Mumbai; Department of Management Studies, Navi Mumbai: Head not named on the university pages read.
- School of Optometry, Pune: Head not named on the university pages read. Institute office email on the university contact page: optometry@bharatividyapeeth.edu (an office address, not the head's own).
- College of Architecture, Pune: Head not named on the university pages read. Institute office email on the university contact page: coarcpune@bharatividyapeeth.edu (an office address, not the head's own).
- College of Ayurved, Pune: Head not named on the university pages read. Institute office email on the university contact page: coayurved@bharatividyapeeth.edu (an office address, not the head's own).
- College of Engineering, Pune: Named as Dean in the faculty carousel on the college home page (read in browser); no email shown there.
- College of Nursing, Pune: Head not named on the university pages read. Institute office email on the university contact page: conpune@bharatividyapeeth.edu (an office address, not the head's own).
- College of Physical Education, Pune: Head not named on the university pages read. Institute office email on the university contact page: bvducopes@gmail.com (an office address, not the head's own).
- Dental College and Hospital, Pune: Head not named on the university pages read. Institute office email on the university contact page: dchpune@bharatividyapeeth.edu (an office address, not the head's own).
- Homoeopathic Medical College, Pune: Head not named on the university pages read. Institute office email on the university contact page: hmc.pune@bharatividyapeeth.edu (an office address, not the head's own).
- Institute of Environment Education and Research, Pune: Head not named on the university pages read. Institute office email on the university contact page: admin@bvieer.edu.in (an office address, not the head's own).
- Institute of Hotel Management and Catering Technology, Pune: Head not named on the university pages read. Institute office email on the university contact page: ihmct@bharatividyapeeth.edu (an office address, not the head's own).
- Interactive Research School for Health Affairs, Pune: Head not named on the university pages read. Institute office email on the university contact page: director.irsha@bharatividyapeeth.edu (an office address, not the head's own).
- Medical College, Pune: Head not named on the university pages read. Institute office email on the university contact page: mcpune@bharatividyapeeth.edu (an office address, not the head's own).
- Rajiv Gandhi Institute of Information Technology and Biotechnology, Pune: Head not named on the university pages read. Institute office email on the university contact page: rgitbt@bharatividyapeeth.edu (an office address, not the head's own).
- School of Audiology and Speech Language Pathology, Pune: Head not named on the university pages read. Institute office email on the university contact page: aslp@bharatividyapeeth.edu (an office address, not the head's own).
- Centre for Health Management Studies and Research, Pune: Head not named on the university pages read. Institute office email on the university contact page: chmsr@bharatividyapeeth.edu (an office address, not the head's own).
- School of Performing Arts, Pune: Head not named on the university pages read. Institute office email on the university contact page: bvduspa@gmail.com (an office address, not the head's own).
- Institute of Management and Entrepreneurship Development, Pune: Head not named on the university pages read. Institute office email on the university contact page: imed@bharatividyapeeth.edu (an office address, not the head's own).
- New Law College, Pune: Head not named on the university pages read. Institute office email on the university contact page: newlawcollege@yahoo.co.in (an office address, not the head's own).
- Social Sciences Centre (MSW), Pune: Head not named on the university pages read. Institute office email on the university contact page: mswpune@bharatividyapeeth.edu (an office address, not the head's own).
- Yashwantrao Chavan Institute of Social Science Studies and Research, Pune: Head not named on the university pages read. Institute office email on the university contact page: ycisssr@bharatividyapeeth.edu (an office address, not the head's own).
- Yashwantrao Mohite College of Arts, Science and Commerce, Pune: Head not named on the university pages read. Institute office email on the university contact page: ymc@bharatividyapeeth.edu (an office address, not the head's own).
- Institute of Management and Research, New Delhi: Head not named on the university pages read. Institute office email on the university contact page: imr@bharatividyapeeth.edu (an office address, not the head's own).
- College of Nursing, Navi Mumbai: Head not named on the university pages read. Institute office email on the university contact page: con.mumbai@bharatividyapeeth.edu (an office address, not the head's own).
- Dental College and Hospital, Navi Mumbai: The university contact page lists the Navi Mumbai nursing college addresses against this college too, so no reliable office email.
- Yashwantrao Mohite Institute of Management, Karad: Head not named on the university pages read. Institute office email on the university contact page: ymimkarad@bharatividyapeeth.edu (an office address, not the head's own).
- College of Nursing, Sangli: Head not named on the university pages read. Institute office email on the university contact page: consangli@bharatividyapeeth.edu (an office address, not the head's own).
- Dental College and Hospital, Sangli: Head not named on the university pages read. Institute office email on the university contact page: dchsangli@bharatividyapeeth.edu (an office address, not the head's own).
- Medical College and Hospital, Sangli: Head not named on the university pages read. Institute office email on the university contact page: mchsangli@bharatividyapeeth.edu (an office address, not the head's own).
- School of Physiotherapy, Sangli: Head not named on the university pages read. Institute office email on the university contact page: sopt.sangli@bharatividyapeeth.edu (an office address, not the head's own).
- Institute of Management and Rural Development Administration, Sangli: Head not named on the university pages read. Institute office email on the university contact page: imrda@bharatividyapeeth.edu (an office address, not the head's own).
- Institute of Management, Kolhapur: Head not named on the university pages read. Institute office email on the university contact page: ravindra.marathe@bharatividyapeeth.edu (an office address, not the head's own).
- Abhijit Kadam Institute of Management and Social Sciences, Solapur: Head not named on the university pages read. Institute office email on the university contact page: akim@bharatividyapeeth.edu (an office address, not the head's own).
- Pages used: https://www.bvuniversity.edu.in/coepune/

## Overall 101-150: Central University of Punjab (gaps)
Official site: https://cup.edu.in

- No head email for 2 of 2: Education, English.
- Open the telephone directory PDF (as on 09.10.2025) on cup.edu.in by hand; it should list all 31 departments with heads and emails.
- Education; English: Read from a stored copy of the page; date unknown.
- Pages used: https://cup.edu.in/education.php/dept_education.php , https://cup.edu.in/lang_lit_culture.php/dept_english.php

## Overall 101-150: Central University of Rajasthan (gaps)
Official site: https://www.curaj.ac.in/

- No head email for 31 of 35: Statistics, Mathematics, Chemistry, Computer Science, Computer Science and Engineering, Economics, English, Architecture, Culture and Media Studies, Hindi, Physics, Commerce, Biochemistry, Microbiology, Pharmacy, Public Policy, Law and Governance, Social Work, Education, Atmospheric Sciences, Yoga, Data Science and Analytics, Sports Bioscience, Sports Biomechanics, Society-Technology Interface, Electronics and Communication Engineering, Linguistics, Biomedical Engineering, Vocational Studies and Skill Development, Health Sciences, Hotel and Tourism Management, Theatre and Performing Arts.
- Heads for most departments still need to be read from each page at curaj.ac.in/departments/department-<name>; many departments print an hod.<dept>@curaj.ac.in address there. The RTI list of heads is an image and could be read by eye.
- Statistics; Mathematics; Computer Science; Computer Science and Engineering; Economics; English; Architecture; Culture and Media Studies; Hindi; Commerce; Biochemistry; Microbiology; Public Policy, Law and Governance; Social Work; Education; Atmospheric Sciences; Yoga; Data Science and Analytics; Sports Bioscience; Sports Biomechanics; Society-Technology Interface; Linguistics; Biomedical Engineering; Vocational Studies and Skill Development; Health Sciences; Hotel and Tourism Management; Theatre and Performing Arts: Head not read; department listed in the university's 2025 RTI disclosure.
- Chemistry: Department page read but it names no head.
- Management: Faculty list shows him as Assistant Professor and Head; hod.mba is printed under the Head heading without a name. Read from a stored copy of the page whose date is not shown, so check it is current.
- Biotechnology: Shown as Associate Professor and Head; hod.biotech listed as the department contact. Read from a stored copy of the page whose date is not shown, so check it is current.
- Environmental Science: Shown as Associate Professor and Head; hod.envs address given under the Head of the Department heading. Read from a stored copy of the page whose date is not shown, so check it is current.
- Physics: Department page names no head; it shows Prof. Manish Dev Shrimali as Dean, School of Physical Sciences.
- Pharmacy; Electronics and Communication Engineering: Shown as Professor and Head; no email on the page. Read from a stored copy of the page whose date is not shown, so check it is current.
- Sports Psychology: Shown as Professor and Head; the hod address is the department's head contact. Read from a stored copy of the page whose date is not shown, so check it is current.
- Pages used: https://www.curaj.ac.in/departments/department-biotechnology , https://www.curaj.ac.in/departments/department-electronics-and-communication-engineering-ece , https://www.curaj.ac.in/departments/department-environmental-science

## Overall 101-150: Central University of Tamil Nadu (check)
Official site: https://cutn.ac.in

- The heads page is dated July 2023, so heads may have changed; the role emails (hod...@cutn.ac.in) should still reach the current head, but names are worth checking on each department page.
- Applied Psychology; Biotechnology; Chemistry; Commerce; Computer Science; English Studies; Economics; Education; Epidemiology and Public Health; Geography; Geology; Hindi; History; Horticulture; Law; Library and Information Science; Management; Mathematics; Materials Science; Media and Communication; Microbiology; Music and Fine Arts; Physical Education and Sports; Physics; Social Work; Statistics and Applied Mathematics; Tamil; Tourism and Hospitality Management: central heads page carries a 2023 date; head may have rotated since
- Pages used: https://cutn.ac.in/department-of-geology/ , https://cutn.ac.in/head-of-the-department/

## Overall 101-150: Chaudhary Charan Singh Haryana Agricultural University (check)
Official site: https://hau.ac.in

- College of Agriculture departments not reached include Plant Pathology, Nematology, Agricultural Meteorology, Forestry, Vegetable Science and Business Management, plus the other Hisar colleges (Basic Sciences, Community Science, Agricultural Engineering, Biotechnology, Fisheries); their pages follow the hau.ac.in/department/<college>/<dept> pattern.
- Agricultural Economics; Agronomy; Entomology: email is the department address
- Agricultural Extension Education: email is the department mailing address
- Horticulture: no title printed; the head's role address implies he is head
- Bajra (Pearl Millet) Section: a crop section, not a full department; no title printed
- Oilseeds Section: a section within Genetics and Plant Breeding; no title printed
- Pages used: https://hau.ac.in/department/Mg==/MQ== , https://hau.ac.in/department/Mg==/MTE= , https://hau.ac.in/department/Mg==/MTI=

## Overall 101-150: Chettinad Academy of Research and Education (gaps)
Official site: https://care.edu.in

- No head email for 39 of 39: Anatomy, Physiology, Biochemistry, Pharmacology, Pathology, Microbiology, Community Medicine, Forensic Medicine and Toxicology, General Medicine, Paediatrics, Pulmonology (TB and Chest), Dermatology and Venereology, Psychiatry, General Surgery, Orthopaedics, Ophthalmology, Otorhinolaryngology (ENT), Anaesthesiology, Radiology, Obstetrics and Gynaecology, Sports Medicine, Nuclear Medicine, Radiation Oncology, Cardiology, Neurology, Medical Gastroenterology, Neonatology, Cardiothoracic Surgery, Neurosurgery, Urology, Surgical Oncology, Medical Oncology, Nephrology, Transfusion Medicine (Blood Bank), Medical Surgical Nursing (Chettinad College of Nursing), Obstetrical and Gynaecological Nursing (Chettinad College of Nursing), Child Health Nursing (Chettinad College of Nursing), Mental Health Nursing (Chettinad College of Nursing), Community Health Nursing (Chettinad College of Nursing).
- No HOD emails on the site; clinical department heads come from an older UGC disclosure page and should be checked against the full Teaching Faculty List (only its first part could be read). Allied Health, Pharmacy, Architecture, Law, Physiotherapy and Occupational Therapy schools were not covered.
- Pharmacology: Listed as Professor & HOD and Vice Principal; the Faculty of Medicine page also names Dr. Arunkumar R as Dean.
- Paediatrics; Pulmonology (TB and Chest); Dermatology and Venereology; Psychiatry; Orthopaedics; Ophthalmology; Otorhinolaryngology (ENT); Anaesthesiology; Radiology; Obstetrics and Gynaecology; Sports Medicine: From older UGC disclosure page; not confirmed on the August 2025 faculty list.
- General Surgery: Department page names him as head; the older UGC page names Dr. Nagarajan D. He is also Medical Superintendent.
- Nuclear Medicine; Radiation Oncology; Cardiology; Neurology; Medical Gastroenterology; Neonatology; Cardiothoracic Surgery; Neurosurgery; Urology; Surgical Oncology; Medical Oncology; Nephrology; Transfusion Medicine (Blood Bank): Head not read.
- Medical Surgical Nursing (Chettinad College of Nursing); Obstetrical and Gynaecological Nursing (Chettinad College of Nursing); Child Health Nursing (Chettinad College of Nursing); Mental Health Nursing (Chettinad College of Nursing); Community Health Nursing (Chettinad College of Nursing): From UGC disclosure page, which may be older.
- Pages used: https://care.edu.in/?p=2314 , https://care.edu.in/general-hospital/departments/department-of-general-surgery/ , https://care.edu.in/teaching-faculty-list/

## Overall 101-150: G. B. Pant University of Agriculture and Technology (gaps)
Official site: https://www.gbpuat.ac.in/

- No head email for 41 of 52: Farm Machinery and Power Engineering, Irrigation and Drainage Engineering, Soil and Water Conservation Engineering, Post Harvest Process and Food Engineering, Civil Engineering, Computer Engineering, Electrical Engineering, Electronics and Communication Engineering, Industrial and Production Engineering, Information Technology, Mechanical Engineering, Biochemistry, Biological Sciences, Chemistry, Environmental Science, Humanities and Social Sciences, Mathematics, Statistics and Computer Science, Microbiology, Molecular Biology and Genetic Engineering, Physics, Plant Physiology, Radiations and Isotopic Tracers Laboratory, Animal Nutrition, Animal Genetics and Breeding, Livestock Production Management, Veterinary Anatomy, Veterinary Microbiology, Veterinary Parasitology, Veterinary Pathology, Veterinary Pharmacology and Toxicology, Veterinary Physiology and Biochemistry, Veterinary Public Health and Epidemiology, Veterinary Surgery and Radiology, Veterinary Gynaecology and Obstetrics, Veterinary Medicine, Veterinary and Animal Husbandry Extension Education, Livestock Products Technology, Veterinary Clinical Complex, College of Community Science, College of Fisheries, College of Agribusiness Management.
- Heads for the Technology, Basic Sciences and Veterinary college departments can be read from each department page (same layout as Agriculture). The Veterinary college page names a different Dean in one table, so check which is current.
- 10 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Agricultural Communication, Agricultural Economics, Agrometeorology, Agronomy, Entomology, Food Science and Technology, Genetics and Plant Breeding, Plant Pathology, Soil Science, Vegetable Science.
- Agricultural Communication; Agricultural Economics; Agrometeorology; Entomology; Food Science and Technology; Genetics and Plant Breeding; Horticulture; Plant Pathology; Soil Science; Vegetable Science: College of Agriculture.
- Agronomy: College of Agriculture. The same person is listed as Dean of the College of Agriculture.
- Farm Machinery and Power Engineering; Irrigation and Drainage Engineering; Soil and Water Conservation Engineering; Post Harvest Process and Food Engineering: College of Technology. The college page links this and three other agricultural engineering departments to one shared page; head not read.
- Civil Engineering; Computer Engineering; Electrical Engineering; Electronics and Communication Engineering; Industrial and Production Engineering; Information Technology; Mechanical Engineering: College of Technology. Department page not read, so head not recorded.
- Biochemistry; Biological Sciences; Chemistry; Environmental Science; Humanities and Social Sciences; Mathematics, Statistics and Computer Science; Microbiology; Molecular Biology and Genetic Engineering; Physics; Plant Physiology; Radiations and Isotopic Tracers Laboratory: College of Basic Sciences and Humanities. Department page not read, so head not recorded.
- Animal Nutrition; Animal Genetics and Breeding; Livestock Production Management; Veterinary Anatomy; Veterinary Microbiology; Veterinary Parasitology; Veterinary Pathology; Veterinary Pharmacology and Toxicology; Veterinary Physiology and Biochemistry; Veterinary Public Health and Epidemiology; Veterinary Surgery and Radiology; Veterinary Gynaecology and Obstetrics; Veterinary Medicine; Veterinary and Animal Husbandry Extension Education; Livestock Products Technology; Veterinary Clinical Complex: College of Veterinary and Animal Sciences. Department page not read, so head not recorded.
- College of Community Science; College of Fisheries; College of Agribusiness Management: Listed as a whole college with its Dean as head; its departments were not read.
- Pages used: https://www.gbpuat.ac.in/administratives/setup/index.html , https://www.gbpuat.ac.in/colleges/COA/D1/index.html , https://www.gbpuat.ac.in/colleges/COA/D10/index.html

## Overall 101-150: Gujarat University (gaps)
Official site: https://www.gujaratuniversity.ac.in

- No head email for 1 of 1: Zoology, Biomedical Technology and Human Genetics (University School of Sciences).
- Retry later: the page https://www.gujaratuniversity.ac.in/directors and the school pages (all-department?schoolid=N) should list departments and heads once the site is reachable.
- Zoology, Biomedical Technology and Human Genetics (University School of Sciences): Head not shown on the cached page.

## Overall 101-150: Indian Statistical Institute (gaps)
Official site: https://www.isical.ac.in

- No head email for 10 of 10: Statistical Sciences Division (formerly Applied Statistics Division), Theoretical Statistics and Mathematics Division, Biological Sciences Division, Computer and Communication Sciences Division, Physics and Earth Sciences Division, Social Sciences Division, Statistical Quality Control and Operations Research Division, ISI Delhi Centre, ISI Bangalore Centre, ISI Chennai Centre.
- Confirm the division heads are still current (the source covers up to March 2025) and add their emails from the ISI faculty directory. Unit-level heads (for example the Applied Statistics Unit) are not listed on the official pages read; the Tezpur centre head was not found.
- Statistical Sciences Division (formerly Applied Statistics Division): Professor-in-Charge from 18 Sep 2024 per the Annual Report 2024-25; the report lists division entries without clearly marking periods. May have changed since.
- Theoretical Statistics and Mathematics Division; Biological Sciences Division; Computer and Communication Sciences Division; Physics and Earth Sciences Division; Social Sciences Division; Statistical Quality Control and Operations Research Division; ISI Delhi Centre; ISI Bangalore Centre: From the Annual Report 2024-25 (officers as of 18 Sep 2024 to 31 Mar 2025); may have changed since.
- ISI Chennai Centre: Listed as Acting Head. From the Annual Report 2024-25 (officers as of 18 Sep 2024 to 31 Mar 2025); may have changed since.
- Pages used: https://smd.isical.ac.in/isical_web/files/about/publications/annual-reports/Annual_Report_2024-25.pdf

## Overall 101-150: Madras Medical College and Government General Hospital, Chennai (gaps)
Official site: https://mmcrgggh.tn.gov.in

- No head email for 20 of 20: Anatomy, Anaesthesia and Critical Care, Biochemistry, Cardiology, Clinical Haematology, Community Medicine, Critical Care Medicine, Cardiovascular and Thoracic Surgery, Dermatology, Venereology, Diabetology, Emergency Medicine, Endocrine Surgery, Endocrinology, Otorhinolaryngology, Forensic Medicine, General Surgery, Orthopaedics, Pharmacology, Hepatology.
- The governance page's heads list continues past Otorhinolaryngology (medicine, surgery, paediatrics, pathology and others are missing) and should be read in full in a normal browser; it is dated December 2023 and carries no emails, so department emails would have to come from each department page.
- Anatomy: list is titled as on December 2023; Professor and Director, Institute of Anatomy
- Anaesthesia and Critical Care: list is titled as on December 2023; Professor and Director, Institute of Anesthesia and Critical Care
- Biochemistry: list is titled as on December 2023; Professor and Director, Institute of Biochemistry
- Cardiology: list is titled as on December 2023; Professor and Director, Institute of Cardiology
- Clinical Haematology; Endocrinology: list is titled as on December 2023; Associate Professor and Head in charge
- Community Medicine: list is titled as on December 2023; Professor and Director, Institute of Community Medicine
- Critical Care Medicine; Dermatology; Diabetology; Endocrine Surgery: list is titled as on December 2023; Professor and Head
- Cardiovascular and Thoracic Surgery: list is titled as on December 2023; Professor and Director
- Venereology: list is titled as on December 2023; Professor and Director, Institute of Venereology
- Emergency Medicine: list is titled as on December 2023; Associate Professor of Anaesthesia and Head, Emergency Medicine
- Otorhinolaryngology: list is titled as on December 2023; Professor and Director, Institute of Oto-Rhino-Laryngology
- Forensic Medicine; General Surgery; Orthopaedics; Pharmacology; Hepatology: department page found by search but the site could not be reached to read it
- Two buildings for this college: Q3520640 (Wikipedia) and nirf-C-49008 (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://mmcrgggh.tn.gov.in/ords/r/wsmmc/mmc12055555/mmc-body-of-governance

## Overall 101-150: Madurai Kamaraj University (gaps)
Official site: https://mkuniversity.ac.in

- No head email for 10 of 21: School of Biomedical Sciences, School of Earth and Atmospheric Sciences, School of Education, School of Historical Studies, School of Indian Languages, School of Linguistics and Communication, School of Performing Arts, School of Religion, Philosophy and Humanist Thought, School of Tamil Studies, School of Youth Empowerment.
- Eight school pages (Earth and Atmospheric Sciences, Historical Studies, Indian Languages, Linguistics and Communication, Performing Arts, Religion Philosophy and Humanist Thought, Tamil Studies, Youth Empowerment) were not read; open them for the chairpersons. Department-level heads would need each department page (e.g. school/sbs/dept_of_bioc.php).
- 3 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: School of Business Studies, School of English and Foreign Languages, School of Mathematics.
- School of Biological Sciences: School-level unit; head is the School Chairperson. Constituent departments: Animal Behaviour and Physiology, Biochemistry, Genetics, Immunology, Microbial Technology, Molecular Biology, Plant Sciences, Plant Morphology and Algology. The email is the school's general address.
- School of Biomedical Sciences: School-level unit. No chairperson named; only a course coordinator for M.Sc Biomedical Sciences, Dr. Ramasamy Subbiah (subbiahr@nrcbsmku.org), is shown.
- School of Biotechnology: School-level unit; head is the School Chairperson. Constituent departments: Genetic Engineering, Molecular Microbiology, Plant Biotechnology.
- School of Business Studies: School-level unit; head is the School Chairperson. Constituent departments: Commerce, Entrepreneurship Studies, Management Studies.
- School of Chemistry: School-level unit; head is the School Chairperson. Constituent departments: Inorganic Chemistry, Organic Chemistry, Physical Chemistry, Natural Products Chemistry, Materials Science.
- School of Earth and Atmospheric Sciences; School of Historical Studies; School of Indian Languages; School of Linguistics and Communication; School of Performing Arts; School of Religion, Philosophy and Humanist Thought; School of Tamil Studies; School of Youth Empowerment: School-level unit. Not read (fetch budget).
- School of Economics: School-level unit; head is the School Chairperson. Constituent departments: Econometrics, Environmental Economics, Mathematical Economics, Agricultural Economics, Human Resource Development Economics, Rural Development Economics, Industrial Economics. Chairperson in charge.
- School of Education: School-level unit; head is the School Chairperson. Constituent departments: Education, Physical Education. Page shows the chairperson title but the name and email fields are blank.
- School of Energy, Environment and Natural Resources: School-level unit; head is the School Chairperson. Constituent departments: Bioenergy, Solar Energy, Environmental Studies, Natural Resources and Waste Recycling, Marine and Coastal Studies. Chairperson in charge.
- School of English and Foreign Languages: School-level unit; head is the School Chairperson. Constituent departments: English and Comparative Literature, English Language Studies, French. Chairperson in charge.
- School of Information Technology: School-level unit; head is the School Chairperson. Constituent departments: Computer Applications, Computer Science, Library and Information Science.
- School of Mathematics: School-level unit; head is the School Chairperson. Constituent departments: Applied Mathematics, Mathematics.
- School of Physics: School-level unit; head is the School Chairperson. Constituent departments: Computational Physics, Laser Studies, Physics, Theoretical Physics.
- School of Social Sciences: School-level unit; head is the School Chairperson. Constituent departments: Political Science, Sociology.
- Pages used: https://mkuniversity.ac.in/new/school/sbs/index , https://mkuniversity.ac.in/new/school/sbt/index , https://mkuniversity.ac.in/new/school/sbuss/index

## Overall 101-150: Maharishi Markandeshwar University, Mullana (gaps)
Official site: https://www.mmumullana.org/

- No head email for 11 of 23: Engineering - Computer Science and Engineering, Engineering - Bio-Sciences and Technology, Engineering - Civil Engineering, Engineering - Mechanical Engineering, Engineering - Electrical Engineering, Engineering - Electronics and Communication Engineering, Engineering - Physics, Engineering - Mathematics, Engineering - Chemistry, Paramedical Sciences, Media and Creative Arts.
- Department-level heads (engineering departments and the medical college's clinical and pre-clinical departments) need to be read in a browser from each department page or the MMIMSR site.
- MM Engineering College (Engineering); MM Institute of Computer Technology and Business Management (Computer Applications); MM College of Dental Sciences and Research; MM Institute of Physiotherapy and Rehabilitation; Hotel Management; MM Institute of Medical Sciences and Research (Medical); MM Institute of Management; MM College of Nursing; MM College of Pharmacy; MM Institute of Nursing; Faculty of Law; Faculty of Agriculture: Institute head (dean, principal or director), not a department head.
- Engineering - Computer Science and Engineering; Engineering - Bio-Sciences and Technology; Engineering - Civil Engineering; Engineering - Mechanical Engineering; Engineering - Electrical Engineering; Engineering - Electronics and Communication Engineering; Engineering - Physics; Engineering - Mathematics; Engineering - Chemistry: Department page did not show a head in a plain fetch.
- Pages used: https://www.mmumullana.org/deans-directors/

## Overall 101-150: Manonmaniam Sundaranar University (gaps)
Official site: https://www.msuniv.ac.in

- No head email for 27 of 27: Geo-Technology, Renewable Energy Science, Archaeology, Biotechnology, Plant Science, Chemistry, Commerce, Communication, Computer Science and Engineering, Criminology and Criminal Justice, Economics, Education, English, Environmental Sciences (Sri Paramakalyani Centre of Excellence), History, Information Technology and Engineering (Centre), Management Studies, Mathematics, Marine Science and Technology (Centre), Pharmaceutical Chemistry, Physical Education and Sports, Physics, Psychology, Sociology, Statistics, Tamil, Animal Science.
- Lists are from early 2025 and give no emails; check each department page on msuniv.ac.in for the current head and email.
- Geo-Technology; Biotechnology; Plant Science; Chemistry; Commerce; Communication; Computer Science and Engineering; English; Environmental Sciences (Sri Paramakalyani Centre of Excellence); Management Studies; Mathematics; Marine Science and Technology (Centre); Physics; Statistics; Animal Science: From the SCAA member list dated 27.01.2025, which may be out of date.
- Renewable Energy Science; Archaeology; Criminology and Criminal Justice; Economics; Education; History; Information Technology and Engineering (Centre); Pharmaceutical Chemistry; Physical Education and Sports; Psychology; Sociology; Tamil: Head in charge. From the SCAA member list dated 27.01.2025, which may be out of date.
- Pages used: https://www.msuniv.ac.in/images/authorities/SCAA_LIST.pdf

## Overall 101-150: Mizoram University (gaps)
Official site: https://mzu.edu.in/

- No head email for 35 of 36: Department of Education, Department of English and Culture Studies, Department of Mizo, Department of Hindi, Department of Economics, Department of Library and Information Science, Department of Commerce, Department of Mass Communication, Department of Tourism and Hospitality Management, Department of Psychology, Department of Public Administration, Department of Political Science, Department of History and Ethnography, Department of Social Work, Department of Sociology, Department of Forestry, Department of Geography and Resource Management, Department of Environmental Science, Department of Horticulture, Aromatic and Medicinal Plants, Department of Geology, Department of Extension Education and Rural Development, Department of Biotechnology, Department of Botany, Department of Zoology, Department of Chemistry, Department of Mathematics and Computer Science, Department of Industrial Chemistry, Department of Information Technology, Department of Electronics and Communication Engineering, Department of Computer Engineering, Department of Electrical Engineering, Department of Civil Engineering, Department of Food Technology, Department of Planning and Architecture, Department of Clinical Psychology.
- Open each department page at mzu.edu.in/department-of-<name>/ and copy the head's name from the header block; official head addresses seem to follow hod.<dept>@mzu.edu.in but only the Management one was read on the page.
- Department of Education; Department of English and Culture Studies; Department of Hindi; Department of Economics; Department of Library and Information Science; Department of Commerce; Department of Mass Communication; Department of Tourism and Hospitality Management; Department of Psychology; Department of Public Administration; Department of Political Science; Department of History and Ethnography; Department of Social Work; Department of Sociology; Department of Forestry; Department of Geography and Resource Management; Department of Environmental Science; Department of Geology; Department of Extension Education and Rural Development; Department of Biotechnology; Department of Botany; Department of Zoology; Department of Mathematics and Computer Science; Department of Industrial Chemistry; Department of Information Technology; Department of Electronics and Communication Engineering; Department of Computer Engineering; Department of Electrical Engineering; Department of Civil Engineering; Department of Food Technology; Department of Planning and Architecture; Department of Clinical Psychology: Head not named on the pages read.
- Department of Mizo: Department page does not mark a head; department email mizo@mzu.edu.in.
- Department of Management: The page header gives this name with the official address hod.management@mzu.edu.in; it does not use the word Head in plain text.
- Department of Horticulture, Aromatic and Medicinal Plants: Listed on the council page as HAMP; full name expanded from the usual department title.
- Department of Chemistry: Department page does not mark a head; department email chemistry@mzu.edu.in.
- Pages used: https://mzu.edu.in/department-of-management/

## Overall 101-150: Mysore University (gaps)
Official site: https://uni-mysore.ac.in/

- No head email for 54 of 56: Department of Studies in Ancient History and Archaeology, Department of Studies in Anthropology, Department of Studies in Christianity, Department of Studies in Jainology and Prakrit, Department of Studies in Communication and Journalism, Department of Studies in Economics and Co-operation, Department of Studies in English, Department of Studies in Geography, Department of Studies in Hindi, Department of Studies in History, Department of Studies in Philosophy, Department of Studies in Political Science, Department of Studies in Sanskrit, Department of Studies in Sociology, Department of Studies in Social Work, Department of Studies in Urdu, Department of Studies in Commerce, Department of Studies in Education, Department of Studies in Law, Department of Studies in Biotechnology, Department of Studies in Biochemistry, Department of Studies in Botany, Department of Studies in Microbiology, Department of Studies in Chemistry, Department of Studies in Computer Science, Department of Studies in Food Science and Nutrition, Department of Studies in Earth Science, Department of Studies in Library and Information Science, Department of Studies in Mathematics, Department of Studies in Physics, Department of Studies in Environmental Science, Department of Studies in Psychology, Department of Studies in Sericulture Science, Department of Studies in Statistics, Department of Studies in Zoology, Department of Studies in Public Administration, Department of Studies in Genetics and Genomics, Department of Studies in Organic Chemistry, Department of Studies in Molecular Biology, Dr. B.R. Ambedkar Research and Extension Centre, Centre for Information Science and Technology, School of Design and Architecture, Centre for Social Inclusion and Exclusion Policy, Centre for Women's Studies, Institute of Development Studies, Kuvempu Institute of Kannada Studies, Oriental Research Institute, Centre for Gandhian Studies (Gandhi Bhavan), School of Foreign Languages, Education Multimedia Research Centre, University School of Engineering, Dr. Babu Jagjivan Ram Studies, Research and Extension Centre, Centre for Materials Science and Technology, B.N. Bahadur Institute of Management Sciences.
- Chair names come from a list that is probably from 2023, so each should be checked against the current department page; almost no emails are published centrally, so department emails need to be gathered from each department page or brochure.
- 2 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Department of Studies in Business Administration, Department of Studies in Physical Education and Sports Science.
- Department of Studies in Ancient History and Archaeology; Department of Studies in Anthropology; Department of Studies in Christianity; Department of Studies in Jainology and Prakrit; Department of Studies in Communication and Journalism; Department of Studies in Economics and Co-operation; Department of Studies in English; Department of Studies in Geography; Department of Studies in Hindi; Department of Studies in History; Department of Studies in Philosophy; Department of Studies in Political Science; Department of Studies in Sociology; Department of Studies in Social Work; Department of Studies in Urdu; Department of Studies in Commerce; Department of Studies in Education; Department of Studies in Law; Department of Studies in Biotechnology; Department of Studies in Biochemistry; Department of Studies in Botany; Department of Studies in Microbiology; Department of Studies in Food Science and Nutrition; Department of Studies in Earth Science; Department of Studies in Library and Information Science; Department of Studies in Mathematics; Department of Studies in Physics; Department of Studies in Environmental Science; Department of Studies in Psychology; Department of Studies in Sericulture Science; Department of Studies in Statistics; Department of Studies in Zoology; Department of Studies in Public Administration; Department of Studies in Genetics and Genomics; Department of Studies in Organic Chemistry; Department of Studies in Molecular Biology: Taken from an undated list of RTI public information officers whose file name suggests September 2023; the head may have changed.
- Department of Studies in Sanskrit: Taken from an undated list of RTI public information officers whose file name suggests September 2023; the head may have changed. Same person listed for several departments, possibly as additional charge.
- Department of Studies in Business Administration; Department of Studies in Physical Education and Sports Science: Taken from an undated list of RTI public information officers whose file name suggests September 2023; the head may have changed. The email is printed against this person in the Academic Council members list of 17 April 2025 (https://uni-mysore.ac.in/english-version/pdf/AC%20Members%20List-17-04-2025.pdf).
- Department of Studies in Chemistry: Taken from an undated list of RTI public information officers whose file name suggests September 2023; the head may have changed. The April 2025 Academic Council list also shows Prof. H.D. Revanasiddappa from this department.
- Department of Studies in Computer Science: Taken from an undated list of RTI public information officers whose file name suggests September 2023; the head may have changed. The Academic Council list of April 2025 shows Prof. Suresh against this department, so the chair may have changed.
- Dr. B.R. Ambedkar Research and Extension Centre; Centre for Information Science and Technology; School of Design and Architecture; Centre for Social Inclusion and Exclusion Policy; Centre for Women's Studies; Institute of Development Studies; Kuvempu Institute of Kannada Studies; Oriental Research Institute; Centre for Gandhian Studies (Gandhi Bhavan); School of Foreign Languages; Education Multimedia Research Centre: Taken from an undated list of RTI public information officers whose file name suggests September 2023; the head may have changed. Listed as director or head.
- University School of Engineering: Shown as Dean of the Faculty of University School of Engineering in the Academic Council list of April 2025.
- Dr. Babu Jagjivan Ram Studies, Research and Extension Centre; Centre for Materials Science and Technology; B.N. Bahadur Institute of Management Sciences: Listed as a university unit on the university's department table; head not found in the pages read.
- Two buildings for this college: Q1370721 (Wikipedia) and nirf-U-0235 (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://uni-mysore.ac.in/english-version/pdf/AC%20Members%20List-17-04-2025.pdf , https://uni-mysore.ac.in/english-version/sites/default/files/content/rti_officers_english-0923.pdf

## Overall 101-150: NITTE (gaps)
Official site: https://nitte.edu.in/

- No head email for 11 of 46: KSHEMA - General Surgery, KSHEMA - Orthopaedics, KSHEMA - Ophthalmology, KSHEMA - Otorhinolaryngology (ENT), KSHEMA - Dermatology, KSHEMA - Anaesthesiology, KSHEMA - Psychiatry, KSHEMA - Radiodiagnosis and Imaging, Nitte Institute of Architecture, Nitte Institute of Communication (Mass Communication and Journalism), NUCSER (Biological Sciences).
- Board of Studies and department pages disagree for KSHEMA Anatomy and General Medicine; check which is current. KSHEMA clinical departments left blank, NMIT Bengaluru and the dental, pharmacy and nursing institutes need their own department pages read.
- KSHEMA - Anatomy: Board of Studies page instead names Dr. Pretty Rathnakar as Professor and Head of Anatomy (hod.anat.kshema@nitte.edu.in, prettyrathnakar@nitte.edu.in); the department page was used as more likely current. The department page also carries a stray Professor and Head profile (Dr. Sudhindra Rao M) that seems misplaced.
- KSHEMA - Physiology: Taken from the university Board of Studies member list, not the department page; may be out of date.
- KSHEMA - Biochemistry: Taken from the Board of Studies member list, not the department page; may be out of date.
- KSHEMA - Pathology; KSHEMA - Microbiology; KSHEMA - Pharmacology; KSHEMA - Forensic Medicine and Toxicology; KSHEMA - Community Medicine; KSHEMA - Pulmonary Medicine; KSHEMA - Urology; ABSMIDS (Dental) - Conservative Dentistry and Endodontics; ABSMIDS (Dental) - Oral and Maxillofacial Surgery: Taken from the Board of Studies member list; may be out of date.
- KSHEMA - General Medicine: Board of Studies page names Dr. Sudhindra Rao as Professor and Head of General Medicine (hod.genmed.kshema@nitte.edu.in); department page used. Check which is current.
- KSHEMA - General Surgery: Email field is blank on the department page.
- Nitte Institute of Architecture: Listed as Professor and Director (institute head), not a department head.
- Nitte Institute of Hospitality Services: Principal of the institute, listed as Board of Studies chair.
- Nitte Institute of Communication (Mass Communication and Journalism): Head of the institute per Board of Studies list.
- NUCSER (Biological Sciences): Listed as Director, NUCSER and Dean of Biological Sciences.
- Two buildings for this college: Q16895874 (Wikipedia) and nirf-U-0239 (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://nitte.edu.in/board-of-studies.php , https://nitte.edu.in/kshema/anatomy.php , https://nitte.edu.in/kshema/department-general-medicine.php

## Overall 101-150: Sri Balaji Vidyapeeth Mahatma Gandhi Medical College Campus (gaps)
Official site: https://mgmcri.ac.in/

- No head email for 21 of 21: Anatomy, Biochemistry, Physiology, Pathology, Microbiology, Pharmacology, Forensic Medicine, Community Medicine, Anaesthesiology, Dermatology, Venereology and Leprosy, Emergency Medicine, General Medicine, General Surgery, Obstetrics and Gynaecology, Orthopaedics, Ophthalmology, Paediatrics, Psychiatry, Pulmonary Medicine, Otorhinolaryngology (ENT), Radiodiagnosis.
- Open each department's Faculty page (pattern mgmcri.ac.in/mgm-dept/<dept>-faculty/) and read the embedded PDF for the row marked Professor & HOD. Heads' emails are not on the site.
- Pages used: https://mgmcri.ac.in/mgm-dept/mgm-anatomy-faculty/ , https://mgmcri.ac.in/mgm-dept/mgm-biochemistry-faculty/

## Overall 101-150: Sri Ramachandra Institute of Higher Education and Research (gaps)
Official site: https://sriramachandra.edu

- No head email for 73 of 73: Anaesthesiology (Medical College), Anatomy (Medical College), Arthroscopy and Sports Medicine (Medical College), Biochemistry (Medical College), Cardiac Anaesthesia (Medical College), Cardiothoracic and Vascular Surgery (Medical College), Cardiology (Medical College), Clinical Immunology and Rheumatology (Medical College), Community Medicine (Medical College), Critical Care Medicine (Medical College), Dermatology (Medical College), Emergency Medicine (Medical College), Endocrinology (Medical College), ENT, Head and Neck Surgery (Medical College), Forensic Medicine (Medical College), General Medicine (Medical College), General Surgery (Medical College), Geriatric Medicine (Medical College), Hand Surgery (Medical College), Hepatology (Medical College), Laboratory Medicine (Medical College), Medical Gastroenterology (Medical College), Medical Oncology (Medical College), Microbiology (Medical College), Neonatology (Medical College), Nephrology (Medical College), Neurosurgery (Medical College), Neurology (Medical College), Neuroradiology (Medical College), Obstetrics and Gynaecology (Medical College), Ophthalmology (Medical College), Orthopaedics (Medical College), Paediatric Medicine (Medical College), Paediatric Oncology (Medical College), Paediatric Surgery (Medical College), Pathology (Medical College), Pharmacology (Medical College), Physiology (Medical College), Plastic Surgery (Medical College), Psychiatry (Medical College), Radiation Oncology (Medical College), Radiology and Imaging Sciences (Medical College), Reproductive Medicine and Surgery (Medical College), Respiratory Medicine (Medical College), Surgical Gastroenterology (Medical College), Surgical Oncology (Medical College), Transfusion Medicine (Medical College), Urology (Medical College), Vascular Surgery (Medical College), Oral Pathology (Dental College), Periodontology (Dental College), Orthodontics (Dental College), Prosthodontics (Dental College), Oral and Maxillofacial Surgery (Dental College), Conservative Dentistry and Endodontics (Dental College), Oral Medicine and Radiology (Dental College), Public Health Dentistry (Dental College), Community Health Nursing (Nursing), Obstetrics and Gynaecology Nursing (Nursing), Nursing Foundation (Nursing), Medical Surgical Nursing (Nursing), Paediatric Nursing (Nursing), Speech Language and Hearing Sciences / Speech Language Pathology, Audiology, Artificial Intelligence and Data Science (Engineering and Technology), Environmental Health Engineering (Public Health), Clinical Nutrition, Biotechnology (Biomedical Sciences), Human Genetics (Biomedical Sciences), Biomedical Sciences, Clinical Psychology, Occupational Therapy (Faculty), Clinical Research (Faculty).
- Department emails on srmcri.sriramachandra.edu are shown only after the page's script runs, so they should be copied by hand in a normal browser. Head names come from Board of Studies lists, not a heads directory; several departments show two different heads on that page and many clinical departments name none.
- Community Medicine (Medical College): the same page names Dr. Pankaj Badamilal Shah as head of Community Medicine on another board
- Microbiology (Medical College): another board on the same page names Dr. M. Shanthi as head of Microbiology
- Pharmacology (Medical College): another board on the same page names Dr. K. Punnagai as head of Pharmacology
- Physiology (Medical College): the faculty list shows a different Physiology head (Dr. Muthu Prathibha K), so this may be out of date
- Oral Pathology (Dental College): also Dean of the dental college
- Public Health Dentistry (Dental College): listed as head in charge
- Speech Language and Hearing Sciences / Speech Language Pathology: another board names Dr. R.C. Perumal as head of Speech Language Pathology
- Artificial Intelligence and Data Science (Engineering and Technology): also written as Dr. Uma S Ranjan
- Biotechnology (Biomedical Sciences): also Principal of the faculty
- Occupational Therapy (Faculty); Clinical Research (Faculty): head of the faculty
- Pages used: https://sriramachandra.edu/authorities/board-of-studies-2/

## Overall 101-150: Tata Institute of Social Sciences (gaps)
Official site: https://tiss.ac.in

- No head email for 23 of 23: Jamsetji Tata School of Disaster Studies, School of Development Studies, School of Education, School of Habitat Studies, School of Health Systems Studies, School of Human Ecology, School of Law, Rights and Constitutional Governance, School of Management and Labour Studies, School of Media and Cultural Studies, School of Skill Education, School of Social Work (Mumbai), School of Rural Development (Tuljapur), School of Educational Studies (Hyderabad), School of Gender and Livelihoods (Hyderabad), School of Gender Studies (Hyderabad), School of Public Policy and Governance (Hyderabad), School of Social Sciences and Humanities (Guwahati), School of Social Work (Guwahati), School of Research Methodology, Centre for Study of Social Exclusion and Inclusive Policies, Centre for Library and Information Management Studies, Centre for Excellence in CSR, Centre for Undergraduate Studies (Guwahati).
- No dean emails are published; a person could collect the chair-...@tiss.edu role addresses from each centre's Contact page. Deans for the Hyderabad, Guwahati and Tuljapur schools and for Health Systems Studies need checking, and the Media and Cultural Studies dean pairing looks doubtful.
- Jamsetji Tata School of Disaster Studies: Academic Council page calls it the School of Disaster Management
- School of Health Systems Studies: no dean named for this school on the Academic Council page
- School of Human Ecology; School of Law, Rights and Constitutional Governance: listed as Officiating Dean
- School of Management and Labour Studies: listed as Dean, SMLS
- School of Media and Cultural Studies: the same page elsewhere ties this person to the School of Health Systems Studies, so the pairing may be a slip on the page
- School of Rural Development (Tuljapur): no school dean shown; campus director is Prof. Bal Nagorao Rakshase
- School of Educational Studies (Hyderabad): no school dean shown; Hyderabad campus director is Prof. Aseem Prakash
- School of Gender and Livelihoods (Hyderabad); School of Gender Studies (Hyderabad); School of Public Policy and Governance (Hyderabad); School of Social Work (Guwahati): no school dean shown
- School of Social Sciences and Humanities (Guwahati): no school dean shown; Guwahati campus director is Prof. Jagannath Ambagudia
- Centre for Study of Social Exclusion and Inclusive Policies; Centre for Library and Information Management Studies: independent centre; chairperson
- Centre for Excellence in CSR; Centre for Undergraduate Studies (Guwahati): independent centre; head not read
- Pages used: https://tiss.ac.in/ac/

## Overall 101-150: University of Agricultural Sciences, Bengaluru (check)
Official site: https://www.uasbangalore.edu.in

- Other constituent colleges (for example at Mandya and Hassan) were not covered. Check the Chintamani Crop Improvement head, since the same person is named Vice-Chancellor on the home page.
- 26 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Agricultural Economics (College of Agriculture, GKVK), Agricultural Entomology (College of Agriculture, GKVK), Agricultural Extension (College of Agriculture, GKVK), Agricultural Meteorology (College of Agriculture, GKVK), Agricultural Microbiology (College of Agriculture, GKVK), Agricultural Statistics, Applied Mathematics and Computer Science (College of Agriculture, GKVK), Agronomy (College of Agriculture, GKVK), Animal Science (College of Agriculture, GKVK), Apiculture (College of Agriculture, GKVK), Crop Improvement and Crop Production (College of Sericulture, Chintamani), Crop Physiology (College of Agriculture, GKVK), Crop Protection and Sericulture (College of Sericulture, Chintamani), Farm Machinery and Power Engineering (College of Agricultural Engineering), Food Science and Nutrition (College of Agriculture, GKVK), Forestry and Environmental Science (College of Agriculture, GKVK), Genetics and Plant Breeding (College of Agriculture, GKVK), Horticulture (College of Agriculture, GKVK), Institute of Agri-Business Management (College of Agriculture, GKVK), Plant Biotechnology (College of Agriculture, GKVK), Plant Pathology (College of Agriculture, GKVK), Processing and Food Engineering (College of Agricultural Engineering), Seed Science and Technology (College of Agriculture, GKVK), Sericulture (College of Agriculture, GKVK), Social Sciences (College of Sericulture, Chintamani), Soil Science and Agricultural Chemistry (College of Agriculture, GKVK), Soil and Water Engineering (College of Agricultural Engineering).
- Printed with a likely typo on the official page, kept as printed: hod.swe.coae@gmai.com.
- Crop Improvement and Crop Production (College of Sericulture, Chintamani): Directory shows him as Dean (Sericulture) and HoD; the university home page names Dr. P. Venkataravana as Vice-Chancellor, so this entry may be out of date.
- Soil and Water Engineering (College of Agricultural Engineering): First address printed as 'gmai.com', probably a typo for gmail.com; kept as printed.
- Pages used: https://www.uasbangalore.edu.in/wp-content/uploads/2025/11/TD25.pdf

## Overall 151-200: Ashoka University (gaps)
Official site: https://www.ashoka.edu.in

- No head email for 20 of 20: Biology, Economics, History, Performing Arts, Psychology and Cognitive Sciences, Chemistry, English, International Relations, Philosophy, Sanskrit Studies, Computer Science, Entrepreneurship and Management, Mathematics, Physics, Sociology and Anthropology, Creative Writing, Environmental Studies, Media Studies, Political Science, Visual Arts.
- Ten department pages were not read (Performing Arts, Psychology, Chemistry, International Relations, Philosophy, Sanskrit Studies, Entrepreneurship, Creative Writing, Media Studies, Visual Arts) and Computer Science's head was not visible. Emails may be on each head's profile page.
- History: Mahesh Rangarajan is listed separately as an honorary History Chair.
- Performing Arts; Psychology and Cognitive Sciences; Chemistry; International Relations; Philosophy; Sanskrit Studies; Entrepreneurship and Management; Creative Writing; Media Studies; Visual Arts: Not read (fetch budget).
- Computer Science: Page read but no head of department shown in the part the tool could read.
- Environmental Studies: Name read on the Sociology and Anthropology page, which shows him as Head of the Department, Environmental Studies; Environmental Studies page itself not read.
- Pages used: https://www.ashoka.edu.in/department/department-of-biology/ , https://www.ashoka.edu.in/department/department-of-economics/ , https://www.ashoka.edu.in/department/department-of-english/

## Overall 151-200: Avinashilingam Institute for Home Science and Higher Education for Women (gaps)
Official site: https://avinuty.ac.in

- No head email for 15 of 41: Information Technology, French, Biomedical Instrumentation Engineering, Civil Engineering, Computer Science and Engineering, Electronics and Communication Engineering, Food Processing and Preservation Technology, Printing Technology, Science and Humanities (Engineering), Physician Assistant, Audiology and Speech Language Pathology, Physiotherapy, Optometry, Clinical Embryology, Clinical Psychology.
- Heads of the 7 engineering departments, Information Technology and the 6 allied health departments are not published in the lists read; the school deans' role emails are given in doubt notes as a fallback.
- Human Development: the April 2026 teaching list named Dr. Ramya Bhaskar (HOD in charge); the August 2026 directory is newer
- Mathematics: head in charge; the April 2026 list named Dr. D. Jayanthi
- Computer Science: the April 2026 list named Dr. B. Kalpana
- Information Technology: no head shown in the staff lists read
- Botany; Music; Psychology; Visual Communication; Education; Special Education: head in charge
- Biochemistry, Biotechnology and Bioinformatics: the directory calls it Biochemistry
- Hindi: also Dean of the School of Arts and Social Sciences
- French: listed in the staff directory with no head marked
- Commerce: the April 2026 list named Dr. K. Kanniammal, now Dean of the school
- Business Administration: the April 2026 list named Dr. K. Ramya
- Biomedical Instrumentation Engineering: engineering heads are not on the staff directory or department page; school dean is Dr. S. Sivakumari, dean_engineering@avinuty.ac.in
- Civil Engineering; Computer Science and Engineering; Electronics and Communication Engineering: department page shows no head
- Science and Humanities (Engineering): supporting department
- Physician Assistant: allied health school is led by a Director, Dr. K. Sambath Rani, director_ahs@avinuty.ac.in
- Pages used: https://avinuty.ac.in/sites/avinuty.ac.in/files/2026-08/Staff%20Directory%20as%20on%2001.08.2026.pdf

## Overall 151-200: Calicut University, Thenhipalem, Malapuram (gaps)
Official site: https://uoc.ac.in/

- No head email for 3 of 37: Academic Staff College (UGC-HRDC), School of Distance Education, Life Long Learning and Extension.
- The page has no date for the head list; rotating headships may have changed. The IQAC subdomain page showed a defacement title, so it was not used as a source.
- 5 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Arabic, Drama and Fine Arts (School of Drama and Fine Arts, Thrissur), Environmental Sciences, Malayalam and Kerala Studies, Sociology.
- Environmental Sciences: Listed as Professor and Co-ordinator.
- Geology: Listed as Assistant Professor and Co-ordinator.
- Institute of Tribal Studies and Research; Physical Education: Listed as Director.
- Law: Listed as Co-ordinator in charge.
- Political Science: Listed as Associate Professor (on deputation); check whether still head.
- Sociology: Listed as Assistant Professor and Coordinator.
- Academic Staff College (UGC-HRDC): Director; no email printed.
- School of Distance Education: No email printed.
- Life Long Learning and Extension: In charge; no email printed.
- Two buildings for this college: Q7895155 (Wikipedia) and nirf-U-0251 (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://uoc.ac.in/index.php/the-university/people/heads-of-departments

## Overall 151-200: Central Agricultural University (gaps)
Official site: https://cau.ac.in

- No head email for 13 of 13: Agricultural Engineering, Agronomy, Agricultural Economics, Animal Sciences, Basic Sciences and Humanities, Biochemistry, Physiology, Microbiology and Environmental Science, Entomology, Extension Education, Genetics and Plant Breeding, Horticulture, Plant Pathology, Soil Science and Agricultural Chemistry, Multi Technology Testing Centre and Vocational Training Centre.
- No head emails are published on the pages read; the Faculty Strength page may show emails in a normal browser. Departments of the other constituent colleges (Umiam, Ranipool, Pasighat, Selesih and others) are not included.
- Animal Sciences: no head named; only one faculty member shown
- Multi Technology Testing Centre and Vocational Training Centre: a training centre listed among the departments
- Pages used: https://cau.ac.in/departments-coa-imphal/

## Overall 151-200: Dibrugarh University (gaps)
Official site: https://www.dibru.ac.in

- No head email for 36 of 36: Anthropology, Applied Geology, Applied Psychology, Assamese, Bodo, Chemistry, Commerce, Economics, Education, English, Geography, History, Life Sciences, Mathematics, Petroleum Technology, Pharmaceutical Sciences, Physics, Political Science, Sociology, Statistics, Dibrugarh University Institute of Engineering and Technology (Computer Science and Engineering, Mechanical, Electronics and Communication, Petroleum Engineering, Basic Science and Humanities), Centre for Atmospheric Studies, Centre for Biotechnology and Bioinformatics, Centre for Computer Science and Applications, Centre for Distance and Online Education, Dr. Bhupen Hazarika Centre for Studies in Performing Arts, Centre for Juridical Studies, Centre for Library and Information Science Studies, Centre for Management Studies, Centre for Social Work Studies, Centre for Studies in Journalism and Mass Communication, Centre for Studies in Languages, Centre for Studies in Philosophy, Centre for Studies in Physical Education and Sports, Centre for Tea and Agro Studies, Centre for Women's Studies.
- Heads are not named on the current official site. Each department page has a department email (for example physics@dibru.ac.in) under Contact; a person could collect those, or check the old website archive (oldweb.dibru.ac.in), which may be out of date.
- Anthropology; Applied Geology; Applied Psychology; Assamese; Bodo; Chemistry; Commerce; Economics; Education; English; Geography; History; Life Sciences; Mathematics; Petroleum Technology; Pharmaceutical Sciences; Political Science; Sociology; Statistics; Dibrugarh University Institute of Engineering and Technology (Computer Science and Engineering, Mechanical, Electronics and Communication, Petroleum Engineering, Basic Science and Humanities); Centre for Atmospheric Studies; Centre for Biotechnology and Bioinformatics; Centre for Computer Science and Applications; Centre for Distance and Online Education; Dr. Bhupen Hazarika Centre for Studies in Performing Arts; Centre for Juridical Studies; Centre for Library and Information Science Studies; Centre for Management Studies; Centre for Social Work Studies; Centre for Studies in Journalism and Mass Communication; Centre for Studies in Languages; Centre for Studies in Philosophy; Centre for Studies in Physical Education and Sports; Centre for Tea and Agro Studies; Centre for Women's Studies: No head named on the official site.
- Physics: No head named; the department page gives a department address, physics@dibru.ac.in, not tied to a named head.

## Overall 151-200: Dr Rajendra Prasad Central Agricultural University (gaps)
Official site: https://rpcau.ac.in

- No head email for 16 of 37: Agricultural Economics, Forestry, Plant Pathology and Nematology, Microbiology, Aquatic Animal Health Management, Aquatic Environment Management, Fish Processing Technology, Fisheries Engineering, Fisheries Economics, Extension and Statistics, Entomology (TCA), Horticulture (TCA), Agricultural Economics (TCA), Agricultural Engineering (TCA), Extension Education (TCA), Agricultural Statistics (TCA), Plant Physiology (TCA).
- College of Community Science, School of Agribusiness and Rural Management and the College of Horticulture and Forestry (Piprakothi) were not read. Several departments show no designated head.
- Agricultural Economics; Forestry; Plant Pathology and Nematology: Post Graduate College of Agriculture. No head named.
- Agricultural Extension Education; Agronomy; Entomology; Horticulture; Genetics and Plant Breeding; Soil Science: Post Graduate College of Agriculture.
- Seed Science and Technology: Post Graduate College of Agriculture. Same person heads Genetics and Plant Breeding.
- Agricultural Biotechnology and Molecular Biology; Statistics and Computer Applications: College of Basic Sciences and Humanities.
- Microbiology: College of Basic Sciences and Humanities. No head named.
- Botany, Plant Physiology and Biochemistry: College of Basic Sciences and Humanities. Listed as in charge, not Head.
- Soil and Water Conservation Engineering; Irrigation and Drainage Engineering; Farm Machinery and Power Engineering; Processing and Food Engineering: College of Agricultural Engineering and Technology.
- Food Technology: College of Agricultural Engineering and Technology. Officer in charge, not Head.
- Aquaculture; Fisheries Resource Management: College of Fisheries.
- Aquatic Animal Health Management; Aquatic Environment Management; Fish Processing Technology; Fisheries Engineering; Fisheries Economics, Extension and Statistics: College of Fisheries. No head named.
- Plant Breeding and Genetics (TCA); Agronomy (TCA); Soil Science (TCA); Plant Pathology (TCA): Tirhut College of Agriculture.
- Entomology (TCA); Horticulture (TCA); Agricultural Economics (TCA); Agricultural Engineering (TCA); Extension Education (TCA); Agricultural Statistics (TCA); Plant Physiology (TCA): Tirhut College of Agriculture. No head named.
- Two buildings for this college: Q7285978 (Wikipedia) and nirf-U-0075 (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://rpcau.ac.in/?p=21202 , https://rpcau.ac.in/academics/colleges/college-of-basic-sciences-humanities/ , https://rpcau.ac.in/academics/colleges/college-of-fisheries/

## Overall 151-200: Dr. Y.S. Parmar University of Horticulture and Forestry (check)
Official site: https://www.uhf.ac.in/

- Department lists for the colleges at Neri (Hamirpur) and Thunag (Mandi) were not read.
- Biotechnology; Entomology; Floriculture and Landscaping; Fruit Science; Plant Pathology; Food Science and Technology; Seed Science and Technology; Vegetable Science; Agribusiness Management: College of Horticulture, Nauni. Email is the department head's office address listed on the contact page.
- Silviculture and Agroforestry; Forest Products; Soil Science and Water Management; Tree Improvement and Genetic Resources; Agrometeorology and Environmental Science; Social Sciences: College of Forestry, Nauni. Email is the department head's office address listed on the contact page.
- Basic Sciences: College of Forestry, Nauni. Email is the department head's office address listed on the contact page. The department page also names Dr Ashu Chandel as Professor and Head.
- Two buildings for this college: Q5304488 (Wikipedia) and nirf-U-0181 (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://www.uhf.ac.in/contact-us

## Overall 151-200: Indian Institute of Science Education and Research, Thiruvananthapuram (gaps)
Official site: https://www.iisertvm.ac.in/

- No head email for 4 of 9: School of Chemistry, Humanities, Centre for High Performance Computing, Centre for Advanced Materials Research with International Engagement (CAMRIE).
- Confirm the heads of Mathematics and Data Science (the Head pages do not use the word Head) and find the Chemistry school head.
- School of Mathematics: He is the person shown on the school's Head page, but the page lists him only as Associate Professor without the word Head.
- School of Data Science: He is the person shown on the school's Head page, listed as Associate Professor and Associate Dean (P and D), School of Physics, without the word Head.
- School of Earth, Environmental and Sustainability Sciences: The page shows the email in an encoded form that reads as this address.
- School of Chemistry: School site did not name a head; school office email pasoc@iisertvm.ac.in.
- Humanities: Head not found.
- Centre for High Performance Computing; Centre for Advanced Materials Research with International Engagement (CAMRIE): Centre page not read.
- Pages used: https://biology.iisertvm.ac.in/people/head , https://datascience.iisertvm.ac.in/people/head , https://eess.iisertvm.ac.in/people/head

## Overall 151-200: KLE Academy of Higher Education and Research (gaps)
Official site: https://kaher.edu.in

- No head email for 1 of 1: General Medicine (J.N. Medical College, Belagavi).
- Check the department and faculty pages of J.N. Medical College (jnmc.edu) and the other constituent college sites listed on the KAHER Academic Affairs page in a normal browser; the KAHER Annual Report 2025 PDF on kaher.edu.in may also list department heads.
- General Medicine (J.N. Medical College, Belagavi): Page says this head took over on 1 October 2014; very likely out of date.
- Pages used: https://jnmc.edu/m-b-b-s-phase-iii-part-ii/department-of-medicine/

## Overall 151-200: Kalinga University (gaps)
Official site: https://kalingauniversity.ac.in

- No head email for 11 of 11: Faculty of Arts and Humanities, Faculty of Commerce and Management, Faculty of Education, Faculty of Information Technology, Faculty of Law, Faculty of Pharmacy, Faculty of Science, Faculty of Technology, Chemistry, Biochemistry, Management.
- The full department list and heads should be read from the Academics page in a normal browser, where it loads by script; no head emails were found, only the registrar's address.
- Faculty of Arts and Humanities; Faculty of Technology: Dean of the faculty
- Faculty of Science: Dean in charge of the faculty (also Deputy Dean of Academic Affairs)
- Chemistry: department head, named as a committee member
- Biochemistry: department head (also Chief Proctor), named as a committee member
- Management: department page names the head role only, with no name
- Pages used: https://kalingauniversity.ac.in/other-committees

## Overall 151-200: Kerala Agricultural University (gaps)
Official site: https://kau.in

- No head email for 21 of 21: Agricultural Economics (College of Agriculture, Vellanikkara), Agricultural Engineering (College of Agriculture, Vellanikkara), Agricultural Entomology (College of Agriculture, Vellanikkara), Agricultural Extension (College of Agriculture, Vellanikkara), Agricultural Meteorology (College of Agriculture, Vellanikkara), Agricultural Microbiology (College of Agriculture, Vellanikkara), Agricultural Statistics (College of Agriculture, Vellanikkara), Agronomy (College of Agriculture, Vellanikkara), Community Science (College of Agriculture, Vellanikkara), Floriculture and Landscaping (College of Agriculture, Vellanikkara), Fruit Science (College of Agriculture, Vellanikkara), Physical Education (College of Agriculture, Vellanikkara), Plant Breeding and Genetics (College of Agriculture, Vellanikkara), Plant Pathology (College of Agriculture, Vellanikkara), Plant Physiology (College of Agriculture, Vellanikkara), Plantation Crops and Spices (College of Agriculture, Vellanikkara), Post Harvest Technology (College of Agriculture, Vellanikkara), Seed Science and Technology (College of Agriculture, Vellanikkara), Soil Science and Agricultural Chemistry (College of Agriculture, Vellanikkara), Vegetable Science (College of Agriculture, Vellanikkara), Nano Science and Technology (College of Agriculture, Vellanikkara).
- Head emails are missing; the KAU handbook 2025-26 PDF (kau.in/sites/default/files/documents/kauhandbook_2025.pdf) likely lists them and could be checked by hand. Eight departments show no head on the teacher list. Other colleges (Vellayani, Tavanur, Forestry, etc.) were not covered.
- Agricultural Entomology (College of Agriculture, Vellanikkara): Department page gives a department address, cohent@kau.in, not tied to the head by name.
- Agricultural Extension (College of Agriculture, Vellanikkara); Agricultural Meteorology (College of Agriculture, Vellanikkara); Agricultural Statistics (College of Agriculture, Vellanikkara); Agronomy (College of Agriculture, Vellanikkara); Fruit Science (College of Agriculture, Vellanikkara); Physical Education (College of Agriculture, Vellanikkara); Seed Science and Technology (College of Agriculture, Vellanikkara); Nano Science and Technology (College of Agriculture, Vellanikkara): No one is marked as Head on the college's teacher list.
- Pages used: https://cohvka.kau.in/view/teacher-profiles

## Overall 151-200: Krishna Vishwa Vidyapeeth, Karad, Maharashtra (gaps)
Official site: https://kvv.edu.in

- No head email for 33 of 38: Physiology, Biochemistry, Microbiology, Forensic Medicine and Toxicology, Community Medicine, Pharmacology, Obstetrics and Gynaecology, Ophthalmology, Anaesthesiology, Radio-diagnosis, Orthopaedics, Dermatology, Venereology and Leprosy, Psychiatry, Respiratory Medicine, Neurosurgery, Plastic and Reconstructive Surgery, Cardiology, Urology, Otorhinolaryngology (ENT), Critical Care Medicine, Neuro-anaesthesia, Emergency Medicine, Medical Gastroenterology, Medical Oncology, Oral Medicine and Radiology (School of Dental Sciences), Conservative Dentistry and Endodontics (School of Dental Sciences), Prosthodontics and Crown and Bridge (School of Dental Sciences), Oral Pathology and Microbiology (School of Dental Sciences), Periodontology (School of Dental Sciences), Public Health Dentistry (School of Dental Sciences), Orthodontics and Dentofacial Orthopaedics (School of Dental Sciences), Paedodontics and Preventive Dentistry (School of Dental Sciences), Oral and Maxillofacial Surgery (School of Dental Sciences).
- Most medical heads come from a July 2024 list; Pathology has already changed, so open each department page for the current head and HOD email. Dental, nursing, physiotherapy, pharmacy and allied sciences heads still to be filled.
- Anatomy: Page meta description names Dr. Megha Arun Doshi instead; HOD section used.
- Physiology; Biochemistry; Microbiology; Forensic Medicine and Toxicology; Community Medicine; Pharmacology; Obstetrics and Gynaecology; Ophthalmology; Anaesthesiology; Radio-diagnosis; Orthopaedics; Dermatology, Venereology and Leprosy; Psychiatry; Respiratory Medicine; Neurosurgery; Plastic and Reconstructive Surgery; Cardiology; Urology; Otorhinolaryngology (ENT); Critical Care Medicine; Neuro-anaesthesia; Emergency Medicine; Medical Gastroenterology: Name from the HOD and unit head list dated 31.07.2024; department page not read.
- Pathology: HOD profile says head since 01/07/2025; older text on the page and the July 2024 list name Dr. S. R. Kanetkar.
- General Surgery: Page meta description names Dr. Hemant Janugade instead; HOD section used.
- Paediatrics: Page meta description names Dr. V Y Kshirsagar instead; HOD section used.
- Medical Oncology: Not in the July 2024 HOD list; page not read.
- Oral Medicine and Radiology (School of Dental Sciences); Conservative Dentistry and Endodontics (School of Dental Sciences); Prosthodontics and Crown and Bridge (School of Dental Sciences); Oral Pathology and Microbiology (School of Dental Sciences); Periodontology (School of Dental Sciences); Public Health Dentistry (School of Dental Sciences); Orthodontics and Dentofacial Orthopaedics (School of Dental Sciences); Paedodontics and Preventive Dentistry (School of Dental Sciences); Oral and Maxillofacial Surgery (School of Dental Sciences): Dental department page not read; head not shown on the dental faculty page.
- Pages used: https://kvv.edu.in/faculty-medical-sciences/Pathology/ , https://kvv.edu.in/faculty-medical-sciences/Pediatrics/ , https://kvv.edu.in/faculty-medical-sciences/anatomy/

## Overall 151-200: Manav Rachna International Institute of Research and Studies (gaps)
Official site: https://manavrachna.edu.in/mriirs

- No head email for 19 of 20: Computer Science and Engineering, Civil Engineering, Electronics and Communication Engineering, Applied Sciences, Biotechnology, Computer Applications, Management Studies, Commerce, Economics, Nutrition and Dietetics, Physiotherapy, Applied Psychology, Design, Hotel Management, Dental Sciences, English, Journalism and Mass Communication, Social and Political Studies, Neuro Rehabilitation.
- Emails need each head's profile page (they are behind email protection). Heads for CSE, Civil, English, Journalism, Social and Political Studies and Neuro Rehabilitation were not shown; check department pages.
- Computer Science and Engineering: No head of department shown in the faculty list; Dr. Rashima Mahajan is listed as Professor and Dean IQAC in this department.
- Civil Engineering: No head shown in the faculty list.
- Electronics and Communication Engineering: Main site lists Dr. Abhiruchi Passi as Professor and HOD; the rd.manavrachna.edu.in copy instead lists Dr. Ashu Gautam as Professor and Head. Check which is current.
- Mechanical Engineering: Email is hidden behind the site's email protection and was decoded from the link, not shown as plain text.
- Management Studies: Listed as Director and HOD; Dr. Deepti Dabas Hazarika is Professor and Dean in the same department (rd copy).
- Commerce: CS Dr. Monika Goel is listed as Professor and Dean in Commerce (rd copy).
- Design: Only on the rd.manavrachna.edu.in copy of the faculty list (HOD, Design); Dr. Pardeep Kumar is Dean, School of Design.
- Hotel Management: Listed as Dean and Director, School of Culinary and Hotel Management, not as HOD (rd copy).
- Dental Sciences: Listed as Prof. and Head, Department of Dental Sciences.
- English; Journalism and Mass Communication; Social and Political Studies; Neuro Rehabilitation: No head shown.
- Pages used: https://manavrachna.edu.in/mriirs/academics/teaching-faculty , https://manavrachna.edu.in/mriirs/academics/teaching-faculty/manoj-nayak , https://rd.manavrachna.edu.in/mriirs/academics/teaching-faculty

## Overall 151-200: Meenakshi Academy of Higher Education and Research (gaps)
Official site: https://maher.ac.in

- No head email for 31 of 31: Oral and Maxillofacial Surgery, Periodontology, Conservative Dentistry and Endodontics, Oral Pathology and Microbiology, Orthodontics and Dentofacial Orthopedics, Prosthodontics and Crown and Bridge, Pedodontics and Preventive Dentistry, Public Health Dentistry, Oral Medicine and Radiology, Anatomy (dental college), Physiology (dental college), Biochemistry (dental college), General Pathology (dental college), Microbiology (dental college), Pharmacology (dental college), Anatomy, Physiology, Biochemistry, Pharmacology, Microbiology, Forensic Medicine, Pathology, Community Medicine, General Medicine, Respiratory Medicine, Psychiatry, Dermatology, General Surgery, Orthopaedics, Ophthalmology, Otorhinolaryngology (ENT).
- Finish the medical college departments after ENT on mmchri.ac.in/faculty, and check the other constituent colleges (nursing, pharmacy, engineering, allied health, physiotherapy, arts and science). No HOD emails are published.
- Oral and Maxillofacial Surgery; Periodontology; Conservative Dentistry and Endodontics; Oral Pathology and Microbiology; Orthodontics and Dentofacial Orthopedics; Prosthodontics and Crown and Bridge; Pedodontics and Preventive Dentistry; Public Health Dentistry; Oral Medicine and Radiology; Biochemistry (dental college); General Pathology (dental college); Pharmacology (dental college): Meenakshi Ammal Dental College.
- Anatomy (dental college); Physiology (dental college); Microbiology (dental college): Meenakshi Ammal Dental College. No head shown.
- Anatomy; Physiology; Biochemistry; Pharmacology; Microbiology; Forensic Medicine; General Medicine; Dermatology; General Surgery; Orthopaedics; Ophthalmology; Otorhinolaryngology (ENT): Meenakshi Medical College Hospital and Research Institute.
- Pathology: Meenakshi Medical College Hospital and Research Institute. No HOD marked; V Eswari is listed as Vice Principal and Professor.
- Community Medicine; Respiratory Medicine; Psychiatry: Meenakshi Medical College Hospital and Research Institute. No HOD marked.
- Pages used: https://madch.edu.in/bms/ , https://madch.edu.in/clinical/ , https://mmchri.ac.in/faculty/

## Overall 151-200: NIMS University (gaps)
Official site: https://nimsuniversity.org/

- No head email for 20 of 20: NIMS Institute of Engineering and Technology, NIMS School of Computing and Artificial Intelligence, NIMS School of Business, NIMS School of Law, NIMS Institute of Hotel Management, NIMS School of Allied Science and Technology, NIMS School of Humanities and Liberal Arts, NIMS Institute of Aviation, NIMS Institute of Fashion, NIMS Institute of Tourism Management, NIMS Institute of Journalism and Mass Communication, NIMS Institute of Public Health and Governance, National Institute of Medical Sciences (Medical College), NIMS Dental College, NIMS College of Allied and Health Care Sciences, NIMS College of Physiotherapy and Occupational Therapy, NIMS Institute of Pharmacy, NIMS Nursing College, NIMS School of Forensic Science, NIMS Axel Pries Institute of Public Health and Biomedical Sciences.
- Heads for the remaining institutes and any emails need to come from each institute page or by contacting the university; the medical college has its own site that was not read.
- NIMS Institute of Engineering and Technology: Page read; no head named.
- NIMS School of Computing and Artificial Intelligence; NIMS Institute of Hotel Management; NIMS School of Allied Science and Technology; NIMS School of Humanities and Liberal Arts; NIMS Institute of Aviation; NIMS Institute of Fashion; NIMS Institute of Tourism Management; NIMS Institute of Journalism and Mass Communication; NIMS Institute of Public Health and Governance; NIMS College of Allied and Health Care Sciences; NIMS School of Forensic Science; NIMS Axel Pries Institute of Public Health and Biomedical Sciences: Institute page not read; head not recorded.
- NIMS School of Business: Shown as Principal, caption reads Principal / HOD; no email.
- NIMS School of Law: Shown as Head of Department under the HOD's message; no email.
- National Institute of Medical Sciences (Medical College): Separate website for the medical college; not read.
- NIMS Dental College; NIMS College of Physiotherapy and Occupational Therapy; NIMS Nursing College: Shown as Principal; no email.
- NIMS Institute of Pharmacy: Shown as Director; no email.
- Pages used: https://nimsuniversity.org/nims-college-of-physiotherapy-and-occupational-therapy , https://nimsuniversity.org/nims-institute-of-dental , https://nimsuniversity.org/nims-institute-of-pharmacy

## Overall 151-200: Odisha University of Agriculture and Technology (gaps)
Official site: https://ouat.ac.in/

- No head email for 11 of 16: Soil Science, Agricultural Economics, Plant Pathology, Entomology, Nematology, Agricultural Extension Education, Vegetable Science, Floriculture and Landscaping, Plant Physiology, Molecular Biology and Biotechnology, Fruit Science.
- Check each remaining department page of the College of Agriculture (Plant Pathology, Entomology, Extension, Horticulture branches, Agricultural Economics) for the current head and email; the Board of Faculty list appears out of date.
- Agronomy: Undated Board of Faculty page names Prof. Prasannajit Mishra instead; department page used as more likely current.
- Agricultural Meteorology: Undated Board of Faculty page names Prof. Tushar Ranjan Mohanty instead; department page used. Second email spelled 'mohaptra' as printed.
- Soil Science: No email on the department page.
- Agricultural Economics: From the undated Board of Faculty list; department page could not be fetched.
- Plant Pathology; Entomology; Nematology; Agricultural Extension Education; Vegetable Science; Floriculture and Landscaping; Plant Physiology; Molecular Biology and Biotechnology; Fruit Science: From the undated Board of Faculty list; may be out of date (two departments checked showed a different head).
- Pages used: https://ouat.ac.in/college-of-agriculture-bhubaneswar/board-of-faculty/ , https://ouat.ac.in/college-of-agriculture-bhubaneswar/department-of-agricultural-meteorology/ , https://ouat.ac.in/college-of-agriculture-bhubaneswar/department-of-agricultural-statistics/

## Overall 151-200: Periyar University (gaps)
Official site: https://www.periyaruniversity.ac.in

- No head email for 28 of 28: Biochemistry, Biotechnology, Microbiology, Computer Science, Library and Information Science, Mathematics, Statistics, Physics, Chemistry, Geology, Commerce, Economics, Management Studies, English, Tamil, Education, Food Science and Nutrition, Textiles and Apparel Design, Sociology, Psychology, Journalism and Mass Communication, History, Botany, Zoology, Nutrition and Dietetics, Energy Science and Technology, Environmental Science, Physical Education.
- Heads and emails for 23 departments need to be copied by hand from each department page once the site loads; only four heads are known, from the Deans page, and none has an email.
- Microbiology: also Dean, Research Affairs; read from the Deans page
- Geology: Senior Professor and Head, also Dean, Student Affairs; read from the Deans page
- Economics: also Dean, Faculty of Arts; read from the Deans page
- Zoology: also Dean, Faculty of Science; read from the Deans page
- Pages used: https://www.periyaruniversity.ac.in/Dean.php

## Overall 151-200: Pondicherry University (gaps)
Official site: https://www.pondiuni.edu.in/

- No head email for 35 of 53: Electronic Media and Mass Communication, Applied Psychology, Banking Technology, Commerce (Karaikal Campus), International Business, Management Studies (Karaikal Campus), Management Studies (Port Blair Campus), Tourism Studies, Coastal Disaster Management, Biochemistry and Molecular Biology, Bioinformatics, Ecology and Environmental Sciences, Food Science and Technology, Ocean Studies and Marine Biology, Centre for Foreign Languages, French, Hindi, Philosophy, Physical Education and Sports, Sanskrit, Centre for European Studies, Centre for Maritime Studies, Centre for Study of Social Inclusion, Centre for Women's Studies, UMISARC - Centre for South Asian Studies, Centre for Pollution Control and Environmental Engineering, Computer Science (Karaikal Campus), Centre for Adult and Continuing Education, Performing Arts, Library and Information Science, Centre for Nano Sciences and Technology, Green Energy Technology, Tamil (Subramania Bharathi School of Tamil Language and Literature), Education, Law.
- About 33 departments and centres still need their head read from their own page (pattern pondiuni.edu.in/department/<slug>/), where a head.<code>@pondiuni.ac.in mailbox is usually shown.
- Earth Sciences; Mathematics: Head (in charge).
- Electronic Media and Mass Communication; Applied Psychology: Head (in charge) named on the home page; email not read from the department page.
- Banking Technology; Commerce (Karaikal Campus); International Business; Management Studies (Karaikal Campus); Management Studies (Port Blair Campus); Tourism Studies; Coastal Disaster Management; Biochemistry and Molecular Biology; Bioinformatics; Ecology and Environmental Sciences; Food Science and Technology; Ocean Studies and Marine Biology; Centre for Foreign Languages; French; Hindi; Philosophy; Physical Education and Sports; Sanskrit; Centre for European Studies; Centre for Maritime Studies; Centre for Study of Social Inclusion; Centre for Women's Studies; UMISARC - Centre for South Asian Studies; Centre for Pollution Control and Environmental Engineering; Computer Science (Karaikal Campus); Centre for Adult and Continuing Education; Performing Arts; Library and Information Science; Centre for Nano Sciences and Technology; Green Energy Technology: Department page not read within budget.
- Tamil (Subramania Bharathi School of Tamil Language and Literature); Education; Law: School page not read within budget.
- Pages used: https://www.pondiuni.edu.in/ , https://www.pondiuni.edu.in/department/department-of-anthropology/ , https://www.pondiuni.edu.in/department/department-of-biotechnology/

## Overall 151-200: Pt. Bhagwat Dayal Sharma University of Health Sciences (gaps)
Official site: https://www.uhsr.ac.in/

- No head email for 16 of 16: Conservative Dentistry, Orthodontics, Prosthodontics, Pedodontics and Preventive Dentistry, Oral Anatomy, Dental Materials, Public Health Dentistry, Periodontics, Oral and Maxillofacial Surgery, Oral Medicine and Radiology, Oral Pathology, Post Graduate Institute of Medical Sciences (PGIMS) - medical college departments, College of Pharmacy, College of Nursing, College of Physiotherapy, State Institute of Mental Health (SIMH).
- Retry pgimsrohtak.ac.in later for the PGIMS department heads; the PGIDS faculty list is a scanned PDF that could be read by eye for heads.
- Conservative Dentistry; Orthodontics; Pedodontics and Preventive Dentistry; Oral Anatomy; Dental Materials; Public Health Dentistry; Periodontics; Oral and Maxillofacial Surgery; Oral Medicine and Radiology; Oral Pathology: Post Graduate Institute of Dental Sciences (PGIDS). Department page not read; the PGIDS faculty list PDF has no readable text.
- Prosthodontics: PGIDS. The home page describes the Principal, Dr. Manu Rathee, as Senior Professor and Head, Prosthodontics. The site's query address principal.pgids@uhsr.ac.in is the Principal's office address.
- Post Graduate Institute of Medical Sciences (PGIMS) - medical college departments: The PGIMS website did not respond (connection timeout in the browser, robots file unreachable for the page reader), so its clinical and pre-clinical departments could not be listed.
- College of Pharmacy; College of Nursing; College of Physiotherapy; State Institute of Mental Health (SIMH): Constituent institute; not read.
- Two buildings for this college: Q30254074 (Wikipedia) and nirf-pt-bhagwat-dayal-sharma-university-health-sciences-haryana (NIRF ranks). The same departments are stored under both; merge the buildings by hand.
- Pages used: https://www.pgids.ac.in/

## Overall 151-200: Sawai Man Singh Medical College (missing)
Official site: https://medicaleducation.rajasthan.gov.in/smsjaipur/

- Nothing could be read: Official site on the Rajasthan medical education portal did not answer: fetches failed (robots.txt unreachable) and the cloud browser got a connection timeout..
- Retry the Rajasthan medical education portal page for SMS Medical College (it may only answer from Indian networks) and copy its department and head list.
- Two buildings for this college: Q7428546 (Wikipedia) and nirf-N-17 (NIRF ranks). Merge the buildings by hand.

## Overall 151-200: Suresh Gyan Vihar University (gaps)
Official site: https://www.gyanvihar.org/

- No head email for 16 of 16: School of Engineering and Technology, School of Pharmacy, School of Agriculture, School of Applied Sciences, School of Health Care - Physiotherapy, School of Health Care - Clinical Psychology, School of Education, School of Hotel Management, School of Interdisciplinary and Liberal Studies, Gyan Vihar Centre of Arts and Design, International School of Business Management, School of Law, Computer Science and Engineering (AESTR), Gyan Vihar Business School, Centre for Bio-Digital Intelligence, Centre for Climate Change and Water Research.
- Heads' emails are not on the school pages; the university telephone directory PDF (gyanvihar.org disclosure section) may list them and should be opened by hand. Engineering department heads sit on the engineering.gyanvihar.org subdomain.
- School of Engineering and Technology; School of Pharmacy; School of Agriculture; International School of Business Management: Dean. No email printed on the page.
- School of Applied Sciences: Principal. No email printed on the page.
- School of Health Care - Physiotherapy: Head, Department of Physiotherapy. No email printed on the page.
- School of Health Care - Clinical Psychology: Head, Clinical Psychology. No email printed on the page.
- School of Education: Principal and Dean. No email printed on the page.
- School of Hotel Management: Listed as HOD of the school. No email printed on the page.
- School of Interdisciplinary and Liberal Studies; School of Law: Head of school. No email printed on the page.
- Gyan Vihar Centre of Arts and Design: Listed as Program Head. No email printed on the page.
- Computer Science and Engineering (AESTR); Gyan Vihar Business School; Centre for Bio-Digital Intelligence; Centre for Climate Change and Water Research: Page not read within budget.
- Pages used: https://www.gyanvihar.org/school/agriculture , https://www.gyanvihar.org/school/applied-sciences , https://www.gyanvihar.org/school/arts-and-design

## Overall 151-200: Swami Rama Himalayan University (gaps)
Official site: https://srhu.edu.in

- No head email for 9 of 40: Neonatology, Paediatric Surgery, Gastroenterology, Clinical Haematology, Medical Oncology, Nuclear Medicine, Physical Medicine and Rehabilitation, Clinical Psychology, Medical Physics.
- Heads for Neonatology, Paediatric Surgery, Gastroenterology, Clinical Haematology, Medical Oncology, Nuclear Medicine and Physical Medicine are not marked; the faculty list is from May 2025, and the non-medical schools still need their heads collected.
- 4 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Forensic Medicine and Toxicology, General Surgery, Orthopaedics, Psychiatry.
- Psychiatry: only a personal webmail address is printed
- Critical Care Medicine: the printed address does not match the name; copied as printed
- Urology; Emergency Medicine: Associate Professor in charge; no head title
- Neonatology; Paediatric Surgery; Gastroenterology; Clinical Haematology; Medical Oncology; Nuclear Medicine; Physical Medicine and Rehabilitation: no head marked on the faculty list
- Clinical Psychology; Medical Physics: not on the medical college faculty list
- Pages used: https://hims.srhu.edu.in/dme-faculty-details/ , https://hims.srhu.edu.in/wp-content/uploads/2025/06/Faculty-List-for-website-HIMS-31.05.2025.pdf

## Overall 151-200: University College of Medical Sciences (gaps)
Official site: https://www.ucms.ac.in

- No head email for 11 of 23: Anaesthesiology, Biostatistics and Medical Informatics, Dentistry, Dermatology, Endocrinology, Ophthalmology, Orthopaedics, Otorhinolaryngology, Psychiatry, Radiology, Respiratory Medicine.
- Heads and emails for Biostatistics and Medical Informatics, Dentistry, Dermatology, Endocrinology, Ophthalmology, Orthopaedics, Otorhinolaryngology, Psychiatry, Radiology and Respiratory Medicine can be copied from each department page (same layout); the Anaesthesiology head's printed email is garbled and should be checked.
- Anaesthesiology: the page prints the address with a stray garbled word in it, so it was left out; most likely the handle mmohta at ucms.ac.in
- Biostatistics and Medical Informatics; Dentistry; Dermatology; Endocrinology; Ophthalmology; Orthopaedics; Otorhinolaryngology; Psychiatry; Radiology; Respiratory Medicine: department page not read (fetch budget)
- Pages used: https://www.ucms.ac.in/departments/anaesthesiology , https://www.ucms.ac.in/departments/anatomy , https://www.ucms.ac.in/departments/biochemistry

## Overall 151-200: University of Lucknow (check)
Official site: https://www.lkouniv.ac.in/

- A few heads hold several departments (for example Dr. Arvind Mohan for Defence Studies, Linguistics and Persian), which may be additional charge; spot check two links where the visible email differs from the mail link.
- 37 head email(s) are personal webmail addresses (gmail, yahoo and the like) as printed on the official page; check they are current: Abhinavgupt Institute of Aesthetics and Shaiva Philosophy, Ancient Indian History and Archaeology, Anthropology, Applied Economics, Biochemistry, Botany, Chemistry, Commerce, Computer Science, Defence Studies, Dr. Giri Lal Gupta Institute of Public Health and Public Affairs, Education, Faculty of Agriculture, Geography, Geology, Hindi and Modern Indian Languages, Institute of Advanced Molecular Genetics and Infectious Diseases, Institute of Development Studies, Institute of Management Sciences, Jyotir Vigyan, Library and Information Science, Linguistics, Management, Mathematics and Astronomy, ONGC Centre of Advanced Studies, Oriental Studies in Sanskrit, Philosophy, Political Science, Population Research Centre, Psychology, Public Administration, Sanskrit and Prakrit Languages, Social Work, Sociology, Statistics, Western History, Zoology.
- Ancient Indian History and Archaeology: Department name printed as Ancient History and Archaeology.
- Geography: The page also lists drdklu@gmail.com in this row, which belongs to another head; left out.
- Home Science: Head post held by the Dean, Faculty of Arts; Dr. Meera Singh is shown as coordinator. Email is the Dean of Arts address.
- Journalism and Mass Communication: Dr. Mukul Srivastava (srivastava_mukul@lkouniv.ac.in) is also listed as coordinator.
- Jyotir Vigyan: Head post held by the Dean, Faculty of Arts; Dr. Shyamlesh Kumar Tiwari is listed beside it, probably as coordinator.
- Social Work: The visible email is socialwork@lkouniv.ac.in but the page's link behind it points to a different address.
- Computer Science: The visible email is comp_science@lkouniv.ac.in but the page's link behind it points to a different address.
- APJ Abdul Kalam Centre for Innovation; Dr. Giri Lal Gupta Institute of Public Health and Public Affairs; Dr. Shanker Dayal Sharma Institute of Democracy; Institute of Advanced Molecular Genetics and Infectious Diseases; Institute for Development of Advanced Computing; Institute for Food Processing and Technology; Institute for Wildlife Sciences; Institute of Development Studies; Institute of Hydrocarbon, Energy and Geo-Resources; Institute of Management Sciences; Institute of Women's Studies; ONGC Centre of Advanced Studies; Population Research Centre: Director or coordinator of the institute or centre.
- Institute of Tourism Studies: Listed as coordinator.
- Institute of Pharmaceutical Sciences: Visible email is director_pharma@lkouniv.ac.in; the link behind it is misspelt on the page.
- Faculty of Engineering and Technology; Faculty of Yoga and Alternative Medicine; Faculty of Agriculture; Abhinavgupt Institute of Aesthetics and Shaiva Philosophy: No separate department head list; the Dean of the faculty is given as head.
- Pages used: https://www.lkouniv.ac.in/en/article/deans , https://www.lkouniv.ac.in/en/page/directors-coordinators , https://www.lkouniv.ac.in/en/page/head-of-departments
