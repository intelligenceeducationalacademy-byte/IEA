import caligraphyImg from '../assets/Caligraphy Workshop 1.jpeg';
import trip1Img from '../assets/Trip/Trip1.jpeg';

import resultHSSC1_2025 from '../assets/Results/2025 hssc1.jpeg';
import resultSSC_2026 from '../assets/Results/2026result.jpeg';
import resultSSC1_23_24 from '../assets/Results/23-24 ssc1.jpeg';
import resultSSC2_23_24 from '../assets/Results/23-24 ssc2.jpeg';

export const events = [
  // CATEGORY: activity
  { id: 8, category: "activity", title: "Trail 5 Hiking Trip", subtitle: "Grade 9-12 Boys", date: "2025-11-01", image: trip1Img, description: "An adventurous hiking trip to Trail 5 Islamabad to build teamwork and stamina." },

  // CATEGORY: workshop
  { id: 6, category: "workshop", title: "Calligraphy Workshop", subtitle: "14 August Special", date: "2026-08-14", image: caligraphyImg, description: "Learn the art of beautiful writing in our interactive workshop." },
  { id: 7, category: "workshop", title: "Calligraphy Competition", date: "2026-08-22", image: caligraphyImg, description: "Watch our students showcase their calligraphy skills in our latest competition." },

  // CATEGORY: result
  { id: 11, category: "result", title: "SSC Results 2026", date: "July 2026", image: resultSSC_2026, description: "Outstanding performance by our students in the 2026 SSC Board Examinations." },
  { id: 12, category: "result", title: "HSSC-1 Results 2025", date: "July 2025", image: resultHSSC1_2025, description: "Exceptional achievements in the HSSC-1 Board Examinations of 2025." },
  { id: 13, category: "result", title: "SSC-1 Results 2023-24", date: "July 2023/24", image: resultSSC1_23_24, description: "Stellar results secured by the SSC-1 batch for the academic year 2023-24." },
  { id: 14, category: "result", title: "SSC-2 Results 2023-24", date: "July 2023/24", image: resultSSC2_23_24, description: "Brilliant performance by the SSC-2 batch in their final board exams." }
];
