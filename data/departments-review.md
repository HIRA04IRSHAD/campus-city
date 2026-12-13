# Departments: colleges to check or fill by hand

Kept up to date with every batch of department data (last batch read 2026-12-13). It lists every college read so far that has missing data or something that looks off. Fix entries in `data/departments.json` by hand, then remove the college from this list.

Status: **missing** = nothing could be read; **gaps** = some departments have no head email; **check** = all departments have an email but something looks off.

Colleges covered so far: NIRF Engineering 2025 ranks 1 to 100 and the 101-150 and 151-200 bands (201 colleges). With data: 194. Departments: 2133. With a head email: 1124.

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

## Band 101-150: Amity University Haryana, Gurgaon (check)
Official site: https://www.amity.edu/gurugram/

- Engineering branches (CSE, ECE, ME, Civil etc.) have no published HOD; directors conflict between the contact page and the leadership page.
- Amity School of Engineering and Technology (ASET) / Amity Institute of Information Technology (AIIT): Listed as Director, not HOD; the institution-leadership page names Prof. (Dr.) Paras Chawla as ASET Director instead.
- Amity School of Applied Sciences (ASAS): Listed as Director, not HOD; the institution-leadership page names Dr Atul Thakur in connection with ASAS.
- Amity School of Earth & Environmental Sciences (ASEES): The institution-leadership page names Professor (Dr) Indu Shekhar Thakur as Director of this school.
- Amity Institute of Biotechnology (AIB): Listed as Director and Dean of the Faculty of Science Engineering and Technology, not HOD.
- Pages used: https://www.amity.edu/gurugram/aset/contactus

## Band 151-200: Amity University Rajasthan, Jaipur (gaps)
Official site: https://www.amity.edu/jaipur/

- No head email for 8 of 8: Computer Science & Engineering, Chemical Engineering, Civil Engineering, Electrical & Electronics Engineering, Electronics & Communication Engg., Food Technology, Information Technology, Mechanical & Automation Engg..
- No HOD emails published on ASET pages; only CSE HOD name found. Check department pages in a browser.
- Computer Science & Engineering: Faculty page writes only 'HOD CSE'; no email given.
- Pages used: https://www.amity.edu/jaipur/aset/faculty

## Band 101-150: Amity University, Kolkata (gaps)
Official site: https://amity.edu/kolkata/

- No head email for 6 of 6: Amity School of Engineering and Technology, Amity Institute of Information Technology, Amity Institute of Applied Sciences, Amity Institute of Biotechnology, Amity School of Architecture & Planning and Amity School of Design, Amity Institute of Environmental Sciences & Amity Institute of Social Sciences.
- Heads of institution named only on a convocation contact page with an empty email column; no emails found.
- Amity School of Engineering and Technology; Amity Institute of Information Technology; Amity Institute of Applied Sciences; Amity Institute of Biotechnology; Amity School of Architecture & Planning and Amity School of Design; Amity Institute of Environmental Sciences & Amity Institute of Social Sciences: Titled Head Of Institution on a convocation contact page. Page has an Email Id column but it was empty in the fetched text; emails may be hidden or not filled.
- Pages used: https://amity.edu/kolkata/Convocation/contact.asp

## Band 101-150: Anurag University (gaps)
Official site: https://anurag.edu.in

- No head email for 3 of 3: Computer Science & Engineering, Civil Engineering, Electrical and Electronics Engineering.
- No HOD emails published; names only for CSE (Dean) and Civil (two conflicting names). Other departments (ECE, Mechanical etc.) not covered.
- Computer Science & Engineering: Titled Dean - Computer Science department, not HOD; no email given.
- Civil Engineering: Same page also lists Dr. B. Narender as Assoc. Professor & HOD-CE, so the current head is unclear.
- Pages used: https://nba.anurag.edu.in/?p=4233 , https://nba.anurag.edu.in/departments/civil-engineering/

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

## Band 151-200: Bharati Vidyapeeth Deemed University College of Engineering (gaps)
Official site: https://bvuniversity.edu.in/coepune/

- No head email for 13 of 13: CHEMICAL ENGINEERING, CIVIL ENGINEERING, COMPUTER ENGINEERING, COMPUTER SCIENCE AND BUSINESS SYSTEM, COMPUTER SCIENCE AND ENGINEERING, ELECTRICAL AND COMPUTER ENGINEERING, ELECTRONICS & COMMUNICATION ENGINEERING, ELECTRONICS AND TELECOMMUNICATIONS ENGINEERING, ENERGY SYSTEMS AND MANAGEMENT, INFORMATION TECHNOLOGY, MECHANICAL ENGINEERING, NANO TECHNOLOGY, ROBOTICS AND AUTOMATION.
- No HOD emails found; fill heads from each department's hods-message page (fetch budget ran out). Email may sit behind a 'mail' link, check in a browser.
- CHEMICAL ENGINEERING: Page has a 'mail' label but no address.
- Pages used: https://bvuniversity.edu.in/coepune/department-of-chemical-engineering/hods-message , https://bvuniversity.edu.in/coepune/department.aspx?deptid=6

## Band 151-200: CGC College of Engineering, Landran (gaps)
Official site: https://www.cgc.edu.in/

- No head email for 4 of 4: Computer Science Engineering, Information Technology, Electronics & Communication Engineering, Mechanical Engineering.
- No HOD names or emails published on the pages read; check contact-us page in a browser.

## Band 151-200: CMR Institute of Technology (gaps)
Official site: https://www.cmrit.ac.in/

- No head email for 12 of 12: Mathematics, Chemistry, Physics, Computer Science & Engineering, Computer Science & Engineering (AI&ML), Computer Science & Engineering (DS), Artificial Intelligence and Data Science, Electronics & Communication Engineering, Information Science & Engineering, Artificial Intelligence and Machine Learning, MCA (Master of Computer Applications), MBA (Master of Business Administration).
- No HOD emails published; names only. 9 department pages not read (fetch budget).
- Information Science & Engineering: Same page also lists Dr. Jagadishwari V as Professor & HOD; unclear which is current.
- Pages used: https://www.cmrit.ac.in/departments/department-of-computer-science-engineering/ , https://www.cmrit.ac.in/departments/department-of-electronics-communications-engineering/ , https://www.cmrit.ac.in/departments/department-of-information-science-engineering/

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

## Band 101-150: Easwari Engineering College (gaps)
Official site: https://srmeaswari.ac.in/

- No head email for 17 of 17: Automobile Engineering, Bio-medical Engineering, Civil Engineering, Computer Science and Engineering, Computer Science and Engineering (Artificial Intelligence and Machine Learning), Computer Science and Engineering (Cyber Security), Computer Science and Design, Electrical and Electronics Engineering, Electronics and Communication Engineering, Mechanical Engineering, Robotics and Automation, Artificial Intelligence and Data Science, Bio Technology, Computer Science and Business System, Information Technology, Master of Business Administration, Master of Computer Application.
- Site refuses WebFetch; open department pages and the 2026-27 faculty list PDF in a normal browser for HOD names/emails.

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

## Band 101-150: Galgotias University (gaps)
Official site: https://www.galgotiasuniversity.edu.in

- No head email for 7 of 7: Department of Civil Engineering, Department of Electrical, Electronics and Communication Engineering, Department of Mechanical Engineering, Department of Computer Science and Engineering (CSE), Department of Artificial Intelligence and Machine Learning (AIML), Department of Artificial Intelligence and Data Science (AIDS), Department of Cyber Security (CyS).
- No HOD names or emails published on department pages; fill by hand.

## Band 101-150: Gandhi Institute of Technology And Management (GITAM) (gaps)
Official site: https://www.gitam.edu

- No head email for 6 of 6: Mechanical Engineering, Civil Engineering, Electrical, Electronics and Communication Engineering, Biotechnology, Artificial Intelligence and Data Science, Computer Science and Systems Engineering.
- HOD names only, no emails published; CSE school departments have no named heads.
- Mechanical Engineering: Read from the older gitam-school-technology-visakhapatnam URL, not the current school page.
- Pages used: https://www.gitam.edu/gitam-school-technology-visakhapatnam/departments/mechanical-engineering , https://www.gitam.edu/visakhapatnam/biotechnology , https://www.gitam.edu/visakhapatnam/civil-engineering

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

## Band 101-150: Hindustan Institute of Technology and Science (gaps)
Official site: https://hindustanuniv.ac.in

- No head email for 14 of 14: Computer Science and Engineering (CSE), Electronics and Communication Engineering (ECE), Electrical and Electronics Engineering (EEE), Mechanical Engineering, Aerospace Engineering, Automobile Engineering, Mechatronics, Civil Engineering, Biotechnology, Computer Applications (SBAS), Computer Science (SBAS), Food Technology (SBAS), Mathematics (SBAS), Pharmacy.
- No HOD emails published; names only from the faculty page.
- Computer Science and Engineering (CSE): Faculty page names him HOD CSE; the old CSE subsite (2022 text) names Dr. Thangakumar as Head. No email published.
- Electronics and Communication Engineering (ECE); Electrical and Electronics Engineering (EEE); Mechanical Engineering; Aerospace Engineering; Automobile Engineering; Mechatronics; Biotechnology; Computer Applications (SBAS); Computer Science (SBAS); Food Technology (SBAS); Mathematics (SBAS); Pharmacy: Name from designation on faculty page; no email published.
- Civil Engineering: Listed as HOD (i/c); no email published.
- Pages used: https://hindustanuniv.ac.in/academics/our-faculty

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

## Band 101-150: Indian Institute of Technology Goa (gaps)
Official site: https://iitgoa.ac.in

- No head email for 1 of 9: Interdisciplinary.
- Pages name Program Chairs only; confirm whether they act as heads, and read the Interdisciplinary page.
- Computer Science and Engineering; Mathematics; Electrical Sciences; School of Physical Sciences; School of Humanities and Social Sciences; School of Mechanical Sciences: Page titles this person Program Chair, not Head; email is a generic program-chair address.
- Chemistry: Page titles this person Program Chair, not Head; email is a generic program-chair address. Written chemistry-program.chair{@}iitgoa.ac.in.
- CME: Page titles this person Program Chair, not Head; email is a generic program-chair address. Department full name not stated on the page read.
- Interdisciplinary: Page not read (fetch budget).
- Pages used: https://iitgoa.ac.in/chairs-head-chemistry/ , https://iitgoa.ac.in/chairs-head-cme/ , https://iitgoa.ac.in/chairs-head-computer/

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

## Band 151-200: JSPM's Rajarshi Shahu College of Engineering (gaps)
Official site: https://www.jspmrscoe.edu.in

- No head email for 4 of 11: Computer Science & Business Systems, Engineering Science and Humanities, MBA, MCA & BCA.
- Contact pages for CSBS, Engineering Sciences and Humanities, MBA and MCA/BCA not read (fetch budget); Computer Engineering mailto link differs from the displayed email.
- Computer Engineering: The displayed email is hod_comp@jspmrscoe.edu.in but the page's mailto link points to svkedar_comp@jspmrscoe.edu.in.
- Electronics & Telecommunication Engineering: The published email is a gmail.com address, not on the college's own domain.
- Pages used: https://www.jspmrscoe.edu.in/ComputerEngineering/contact-us , https://www.jspmrscoe.edu.in/automation-and-robotics/contact-us , https://www.jspmrscoe.edu.in/civil-engineering/contact-us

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

## Band 101-150: MIT World Peace University (gaps)
Official site: https://mitwpu.edu.in

- No head email for 1 of 1: Department of Civil Engineering.
- Head-of-school pages on *.mitwpu.edu.in subdomains (civil, mechanical, computer, petroleum, ECE) were unreachable and should be checked by hand.

## Band 101-150: Maharishi Markandeshwar University, Mullana (missing)
Official site: https://www.mmumullana.org/

- Nothing could be read: no_department_list_found.
- HOD data may be in the MMEC mandatory disclosure PDF (https://mmumullana.org/wp-content/uploads/2026/02/Mandatory-disclosure-2025.pdf), which could not be read.

## Band 101-150: Mahindra University (gaps)
Official site: https://www.mahindrauniversity.edu.in

- No head email for 1 of 2: Department of Mechanical and Aerospace Engineering.
- Other Ecole Centrale School of Engineering departments (CSE/AI, Civil, Mathematics, Physics, etc.) not checked.
- Department of Mechanical and Aerospace Engineering: HOD named on department page; his profile shows no email.
- Pages used: https://www.mahindrauniversity.edu.in/department-of-mechanical-engineering/ , https://www.mahindrauniversity.edu.in/faculty/dr-aditya-abburi/

## Band 101-150: Manav Rachna International Institute of Research and Studies (missing)
Official site: https://manavrachna.edu.in/

- Nothing could be read: fetch_refused.
- Retry the per-department hods-message pages (CSE, ME, Applied Science, Biotechnology, ECE, Civil) when the redirect loop is fixed.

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

## Band 151-200: RMK Engineering College (gaps)
Official site: https://www.rmkec.ac.in

- No head email for 13 of 13: Civil Engineering, Computer Science and Engineering, Computer Science and Engineering (Artificial Intelligence), Computer Science and Engineering and Business Systems, Computer Science and Engineering (AR/VR and Media Design), Electrical and Electronics Engineering, Electronics and Communication Engineering, Electronics and Communication Engineering (Advanced Communication Technology), Electronics and Communication Engineering (VLSI Design and Technology), Information Technology, Mechanical Engineering, Science and Humanities, Master of Business Administration (MBA).
- fetch budget: read the remaining department HOD pages (rmkec.ac.in/2023/<dept>/hod/); none seen so far publish an HOD email.
- Pages used: https://rmkec.ac.in/2023/dep_civil_eng/hod , https://www.rmkec.ac.in/2023/computerscience_eng/hod/

## Band 101-150: Rajalakshmi Engineering College (gaps)
Official site: https://www.rajalakshmi.org

- No head email for 1 of 1: Computer Science and Engineering.
- Only CSE covered; read each dept-*-faculty.php page for the other departments' heads. No HOD emails seen.
- Computer Science and Engineering: No email given for the head on the faculty page.
- Pages used: https://rajalakshmi.org/dept-cse-faculty.php

## Band 151-200: Ramdeobaba University (gaps)
Official site: https://rbunagpur.in

- No head email for 11 of 12: Department of Computer Science and Engineering, Department of Computer Science and Applications, Department of Electronics Engineering, Department of Electrical Engineering, Department of Electronics and Communication Engineering, Department of Mechanical Engineering, Department of Civil Engineering, Department of Chemistry, Department of Humanities, Department of Mathematics, Department of Physics.
- fetch budget: check each department page for its head; faculty lists are on rbufaculty.com (separate domain, not used).
- Department of Computer Science and Engineering: Page names no single head; it lists six Associate Heads (Dr. Preeti Voditel, Dr. Aarti Karandikar, Dr. Rashmi Welekar, Dr. Pravin Sonsare, Dr. Abhijeet Raipurkar, Dr. Khushboo Khurana) with hodcse1 to hodcse6@rbunagpur.in.
- Department of Information Technology and Security: Email domain rknec.edu differs from rbunagpur.in, and this older-style page is not linked from the current department menu.
- Pages used: https://rbunagpur.in/Departments/IT/people.aspx?d=2

## Band 101-150: SVKM's Narsee Monjee Institute of Management Studies (check)
Official site: https://www.nmims.edu

- Check the Computer Engineering and Data Science emails, because the email links point to other addresses; other NMIMS campuses were not covered.
- Computer Engineering: The page shows dhirendra.mishra@nmims.edu but the email link behind it goes to a different person's address (nishita.parekh@nmims.edu).
- Data Science: The page shows siba.panda@nmims.edu but the email link behind it goes to a different person's address (sarada.Samantaray@nmims.edu).
- Master of Computer Application: Listed as a section head, not a head of department.
- Pages used: https://engineering.nmims.edu/about-mpstme/administration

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

## Band 151-200: Sona College of Technology (gaps)
Official site: https://www.sonatech.ac.in

- No head email for 14 of 15: Mechanical Engineering, Mechatronics Engineering, Electrical & Electronics Engineering, Electronics & Communication Engineering, Biomedical Engineering, Information Technology, Civil Engineering, Fashion Technology, Master of Business Administration, Master of Computer Applications, Mathematics, Science, English, General Engineering.
- HOD emails missing for most departments; check each department's faculty page (e.g. sonatech.ac.in/<dept>/...faculty...) for the head.
- Mechanical Engineering: Search listing titled Dr. D. SENTHIL KUMAR 'Professor / HOD' (senthilkumard@sonatech.ac.in), but the profile page itself does not state he is HOD, so not recorded.
- Pages used: https://sonatech.ac.in/cse/sona-pg-faculty-cse.php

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

## Band 151-200: Vignan Institute of Technology and Science (gaps)
Official site: https://vignanits.ac.in

- No head email for 12 of 12: CSE, CSE (AI & ML), CSE (Data Science), CSE (IT), AI & ML, AI & DS, EIE, ECE, EEE, Mechanical, Civil, BS&H.
- No HOD names or emails read; department pages need a browser (cse.php refused the fetch).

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

## Band 151-200: Yeshwantrao Chavan College of Engineering (gaps)
Official site: https://ycce.edu

- No head email for 2 of 2: Computer Technology, Applied Sciences.
- Department list and HOD emails need to be filled; fetch budget ran out.
- Applied Sciences: URL seen in search results only; page not read.
- Pages used: https://ycce.edu/computer-technology-about-department/
