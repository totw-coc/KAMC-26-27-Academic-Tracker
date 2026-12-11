// Edit this file to add, rename or reorder topics. Keep the order stable once you start tracking
// (progress is stored by block id + position). Level: J = junior, S = senior.
// Format codes: C case-based, R rapid review, L literature review, V review with imaging, K consultant talk
const FORMATS = {C:'Case-based', R:'Rapid review', L:'Literature review', V:'Review with imaging', K:'Consultant talk', X:'Senior talk'};

const QUIZZES = [
  {n:1, date:'2026-12-29', label:'Tuesday 29 December 2026', blocks:['neuro','ortho','peds','ent','oph']},
  {n:2, date:'2027-03-15', label:'Monday 15 March 2027',     blocks:['tox','obgyn']},
  {n:3, date:'2027-06-09', label:'Wednesday 9 June 2027',    blocks:['neph','gi','id','env','ems']}
];

const BLOCKS = [
 {id:'neuro', name:'Neurology', color:'#0b4f6c', topics:[
  ['CNS infections','C','S'],['Stroke','C','S'],['How to read a CT brain','V','S'],['Approach to altered mental status','R','J'],
  ['Seizure','R','S'],['Neuromuscular disorders','R','S'],['Spinal cord disorders','X','S'],['Headache','R','S'],['Neurology literature review','L','S']]},
 {id:'ortho', name:'Orthopedics', color:'#2d4a43', topics:[
  ['General principles and approach','V','J'],['Pelvis injuries','X','S'],['Femur and hip injuries','X','S'],['Back and spine','X','J'],
  ['Upper limb 1: shoulder, humerus, elbow','X','J'],['Upper limb 2: hand, wrist, forearm','X','S'],['Ankle','X','S'],['Foot','X','S'],['Knee and lower leg injuries','X','S']]},
 {id:'peds', name:'Pediatrics', color:'#3f8f87', topics:[
  ['How to examine a kid','K','S'],['Common ED presentations in pediatrics','C','J'],['Child abuse and neglect','K','S'],['Fever in pediatrics versus neonates','R','S'],
  ['Basics of neonatal and pediatric resuscitation','K','S'],['DKA and endocrine disorders','C','S'],['Neurological presentations 1','C','S'],['Neurological presentations 2','C','S'],
  ['Pediatric cardiology presentations','C','S'],['Respiratory 1: the child with stridor','C','S'],['Respiratory 2: the wheezy chest','C','J'],
  ['Beyond gastroenteritis','C','J'],['Gastroenterology presentations in pediatrics','C','S']]},
 {id:'ent', name:'ENT', color:'#6f8fb8', topics:[['The ear','X','J'],['The nose','X','S'],['The throat','X','S']]},
 {id:'oph', name:'Ophthalmology', color:'#8d82bd', topics:[['The red and painful eye','X','J'],['Acute vision loss','X','S'],['Eye trauma and the orbit','V','S']]},
 {id:'tox', name:'Toxicology', color:'#0b4f6c', topics:[
  ['Approach to the poisoned patient','X','J'],['Acetaminophen overdose','C','S'],['Stimulant abuse','R','S'],['Sedatives','C','J'],['Toxic alcohols','C','S'],
  ['Withdrawal syndromes in the ED','R','S'],['Aspirin and NSAIDs','C','S'],['Antidepressants and antipsychotics','C','S'],['Cardiovascular medications','C','S'],
  ['Iron','R','J'],['Inhaled toxins','C','S'],['Heavy metals','C','J'],['Cholinergics and anticholinergics','C','S'],['Miscellaneous toxins','R','S']]},
 {id:'obgyn', name:'Obstetrics and Gynecology', color:'#a8842f', topics:[
  ['Bleeding in pregnancy','R','J'],['The intrapartum patient','X','S'],['Postpartum collapse','R','S'],['Gynecological emergencies','C','J'],
  ['Medical illness in pregnancy','C','S'],['Medication safety in pregnancy','X','J']]},
 {id:'neph', name:'Nephrology and Urology', color:'#2d4a43', topics:[
  ['Urological emergencies','C','J'],['Urinary tract infection','R','S'],['Dialysis emergencies','C','S'],['Renal failure','R','S']]},
 {id:'gi', name:'Gastroenterology', color:'#3f8f87', topics:[
  ['Approach to abdominal pain','C','J'],['Gastrointestinal bleeding','C','S'],['Constipation','C','J'],['Disorders of the intestines','R','S'],
  ['Jaundice and hepatic disorders','R','S'],['Esophagus, stomach and duodenum emergencies','R','S'],['Anorectal disorders','R','J'],['GI literature review','L','S']]},
 {id:'id', name:'Infectious Disease', color:'#6f8fb8', topics:[
  ['Viral illnesses','C','S'],['Zoonotic infections','X','S'],['Skin and soft tissue infections','R','J'],['Bone and joint infections','X','S'],
  ['Extrapulmonary tuberculosis','C','S'],["Traveler's fever",'X','S'],['HIV and AIDS','X','S'],['Sexually transmitted infections','R','S'],
  ['Mammalian bites and rabies','C','J'],['Infectious diarrhea','X','J'],['ID literature review','L','S']]},
 {id:'env', name:'Environmental', color:'#8d82bd', topics:[
  ['Heat illness and frostbite','C','J'],['High altitude illnesses','C','J'],['Electrical injuries','C','S'],['Hypothermia','C','S'],
  ['Drowning and near drowning','R','S'],['Deep sea injuries','C','S']]},
 {id:'ems', name:'EMS, Disaster and Forensic Medicine', color:'#a8842f', topics:[
  ['Emergency medical services and prehospital care','K','S'],['Disaster preparedness and mass casualty incidents','X','S'],['Forensic emergency medicine','X','S']]}
];
