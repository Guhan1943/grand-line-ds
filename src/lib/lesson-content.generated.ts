import type { ComponentType } from "react";
import LessonContent1 from "../../content/dsa/chapters/01/1.1.mdx";
import LessonContent2 from "../../content/dsa/chapters/01/1.2.mdx";
import LessonContent3 from "../../content/dsa/chapters/01/1.3.mdx";
import LessonContent4 from "../../content/dsa/chapters/01/1.4.mdx";
import LessonContent5 from "../../content/dsa/chapters/01/1.5.mdx";
import LessonContent6 from "../../content/dsa/chapters/01/1.6.mdx";
import LessonContent7 from "../../content/dsa/chapters/01/1.7.mdx";
import LessonContent8 from "../../content/dsa/chapters/01/1.8.mdx";
import LessonContent9 from "../../content/dsa/chapters/01/1.9.mdx";
import LessonContent10 from "../../content/dsa/chapters/01/1.10.mdx";
import LessonContent11 from "../../content/dsa/chapters/01/1.11.mdx";
import LessonContent12 from "../../content/dsa/chapters/01/1.12.mdx";
import LessonContent13 from "../../content/dsa/chapters/01/1.13.mdx";
import LessonContent14 from "../../content/dsa/chapters/01/1.14.mdx";
import LessonContent15 from "../../content/dsa/chapters/01/1.15.mdx";
import LessonContent16 from "../../content/dsa/chapters/01/1.16.mdx";
import LessonContent17 from "../../content/dsa/chapters/01/1.17.mdx";
import LessonContent18 from "../../content/dsa/chapters/01/1.18.mdx";
import LessonContent19 from "../../content/dsa/chapters/01/1.19.mdx";
import LessonContent20 from "../../content/dsa/chapters/01/1.20.mdx";
import LessonContent21 from "../../content/dsa/chapters/01/1.21.mdx";
import LessonContent22 from "../../content/dsa/chapters/01/1.22.mdx";
import LessonContent23 from "../../content/dsa/chapters/01/1.23.mdx";
import LessonContent24 from "../../content/dsa/chapters/01/1.24.mdx";
import LessonContent25 from "../../content/dsa/chapters/01/1.25.mdx";
import LessonContent26 from "../../content/dsa/chapters/01/1.26.mdx";
import LessonContent27 from "../../content/dsa/chapters/01/1.27.mdx";
import LessonContent28 from "../../content/dsa/chapters/01/1.28.mdx";
import LessonContent29 from "../../content/dsa/chapters/02/2.1.mdx";
import LessonContent30 from "../../content/dsa/chapters/02/2.2.mdx";
import LessonContent31 from "../../content/dsa/chapters/02/2.3.mdx";
import LessonContent32 from "../../content/dsa/chapters/02/2.4.mdx";
import LessonContent33 from "../../content/dsa/chapters/02/2.5.mdx";
import LessonContent34 from "../../content/dsa/chapters/02/2.6.mdx";
import LessonContent35 from "../../content/dsa/chapters/02/2.7.mdx";
import LessonContent36 from "../../content/dsa/chapters/02/2.8.mdx";
import LessonContent37 from "../../content/dsa/chapters/02/2.9.mdx";
import LessonContent38 from "../../content/dsa/chapters/02/2.10.mdx";
import LessonContent39 from "../../content/dsa/chapters/02/2.11.mdx";
import LessonContent40 from "../../content/dsa/chapters/02/2.12.mdx";
import LessonContent41 from "../../content/dsa/chapters/03/3.1.mdx";
import LessonContent42 from "../../content/dsa/chapters/03/3.2.mdx";
import LessonContent43 from "../../content/dsa/chapters/03/3.3.mdx";
import LessonContent44 from "../../content/dsa/chapters/03/3.4.mdx";
import LessonContent45 from "../../content/dsa/chapters/03/3.5.mdx";
import LessonContent46 from "../../content/dsa/chapters/03/3.6.mdx";
import LessonContent47 from "../../content/dsa/chapters/03/3.7.mdx";
import LessonContent48 from "../../content/dsa/chapters/03/3.8.mdx";
import LessonContent49 from "../../content/dsa/chapters/03/3.9.mdx";
import LessonContent50 from "../../content/dsa/chapters/03/3.10.mdx";
import LessonContent51 from "../../content/dsa/chapters/03/3.11.mdx";
import LessonContent52 from "../../content/dsa/chapters/03/3.12.mdx";
import LessonContent53 from "../../content/dsa/chapters/04/4.1.mdx";
import LessonContent54 from "../../content/dsa/chapters/04/4.2.mdx";
import LessonContent55 from "../../content/dsa/chapters/04/4.3.mdx";
import LessonContent56 from "../../content/dsa/chapters/04/4.4.mdx";
import LessonContent57 from "../../content/dsa/chapters/04/4.5.mdx";
import LessonContent58 from "../../content/dsa/chapters/04/4.6.mdx";
import LessonContent59 from "../../content/dsa/chapters/04/4.7.mdx";
import LessonContent60 from "../../content/dsa/chapters/05/5.1.mdx";
import LessonContent61 from "../../content/dsa/chapters/05/5.2.mdx";
import LessonContent62 from "../../content/dsa/chapters/05/5.3.mdx";
import LessonContent63 from "../../content/dsa/chapters/05/5.4.mdx";
import LessonContent64 from "../../content/dsa/chapters/05/5.5.mdx";
import LessonContent65 from "../../content/dsa/chapters/05/5.6.mdx";
import LessonContent66 from "../../content/dsa/chapters/05/5.7.mdx";
import LessonContent67 from "../../content/dsa/chapters/06/6.1.mdx";
import LessonContent68 from "../../content/dsa/chapters/06/6.2.mdx";
import LessonContent69 from "../../content/dsa/chapters/06/6.3.mdx";
import LessonContent70 from "../../content/dsa/chapters/06/6.4.mdx";
import LessonContent71 from "../../content/dsa/chapters/06/6.5.mdx";
import LessonContent72 from "../../content/dsa/chapters/06/6.6.mdx";
import LessonContent73 from "../../content/dsa/chapters/06/6.7.mdx";
import LessonContent74 from "../../content/dsa/chapters/06/6.8.mdx";
import LessonContent75 from "../../content/dsa/chapters/06/6.9.mdx";
import LessonContent76 from "../../content/dsa/chapters/06/6.10.mdx";
import LessonContent77 from "../../content/dsa/chapters/06/6.11.mdx";
import LessonContent78 from "../../content/dsa/chapters/06/6.12.mdx";
import LessonContent79 from "../../content/dsa/chapters/06/6.13.mdx";
import LessonContent80 from "../../content/dsa/chapters/06/6.14.mdx";
import LessonContent81 from "../../content/dsa/chapters/07/7.1.mdx";
import LessonContent82 from "../../content/dsa/chapters/07/7.2.mdx";
import LessonContent83 from "../../content/dsa/chapters/07/7.3.mdx";
import LessonContent84 from "../../content/dsa/chapters/07/7.4.mdx";
import LessonContent85 from "../../content/dsa/chapters/07/7.5.mdx";
import LessonContent86 from "../../content/dsa/chapters/07/7.6.mdx";
import LessonContent87 from "../../content/dsa/chapters/07/7.7.mdx";
import LessonContent88 from "../../content/dsa/chapters/07/7.8.mdx";
import LessonContent89 from "../../content/dsa/chapters/08/8.1.mdx";
import LessonContent90 from "../../content/dsa/chapters/08/8.2.mdx";
import LessonContent91 from "../../content/dsa/chapters/08/8.3.mdx";
import LessonContent92 from "../../content/dsa/chapters/08/8.4.mdx";
import LessonContent93 from "../../content/dsa/chapters/08/8.5.mdx";
import LessonContent94 from "../../content/dsa/chapters/08/8.6.mdx";
import LessonContent95 from "../../content/dsa/chapters/08/8.7.mdx";
import LessonContent96 from "../../content/dsa/chapters/08/8.8.mdx";
import LessonContent97 from "../../content/dsa/chapters/08/8.9.mdx";
import LessonContent98 from "../../content/dsa/chapters/08/8.10.mdx";
import LessonContent99 from "../../content/dsa/chapters/08/8.11.mdx";
import LessonContent100 from "../../content/dsa/chapters/09/9.1.mdx";
import LessonContent101 from "../../content/dsa/chapters/09/9.2.mdx";
import LessonContent102 from "../../content/dsa/chapters/09/9.3.mdx";
import LessonContent103 from "../../content/dsa/chapters/09/9.4.mdx";
import LessonContent104 from "../../content/dsa/chapters/09/9.5.mdx";
import LessonContent105 from "../../content/dsa/chapters/09/9.6.mdx";
import LessonContent106 from "../../content/dsa/chapters/09/9.7.mdx";
import LessonContent107 from "../../content/dsa/chapters/09/9.8.mdx";
import LessonContent108 from "../../content/dsa/chapters/09/9.9.mdx";
import LessonContent109 from "../../content/dsa/chapters/10/10.1.mdx";
import LessonContent110 from "../../content/dsa/chapters/10/10.2.mdx";
import LessonContent111 from "../../content/dsa/chapters/10/10.3.mdx";
import LessonContent112 from "../../content/dsa/chapters/10/10.4.mdx";
import LessonContent113 from "../../content/dsa/chapters/10/10.5.mdx";
import LessonContent114 from "../../content/dsa/chapters/10/10.6.mdx";
import LessonContent115 from "../../content/dsa/chapters/10/10.7.mdx";
import LessonContent116 from "../../content/dsa/chapters/10/10.8.mdx";
import LessonContent117 from "../../content/dsa/chapters/10/10.9.mdx";
import LessonContent118 from "../../content/dsa/chapters/10/10.10.mdx";
import LessonContent119 from "../../content/dsa/chapters/10/10.11.mdx";
import LessonContent120 from "../../content/dsa/chapters/10/10.12.mdx";
import LessonContent121 from "../../content/dsa/chapters/10/10.13.mdx";
import LessonContent122 from "../../content/dsa/chapters/10/10.14.mdx";
import LessonContent123 from "../../content/dsa/chapters/10/10.15.mdx";
import LessonContent124 from "../../content/dsa/chapters/10/10.16.mdx";
import LessonContent125 from "../../content/dsa/chapters/10/10.17.mdx";
import LessonContent126 from "../../content/dsa/chapters/10/10.18.mdx";
import LessonContent127 from "../../content/dsa/chapters/10/10.19.mdx";
import LessonContent128 from "../../content/dsa/chapters/10/10.20.mdx";
import LessonContent129 from "../../content/dsa/chapters/11/11.1.mdx";
import LessonContent130 from "../../content/dsa/chapters/11/11.2.mdx";
import LessonContent131 from "../../content/dsa/chapters/11/11.3.mdx";
import LessonContent132 from "../../content/dsa/chapters/11/11.4.mdx";
import LessonContent133 from "../../content/dsa/chapters/11/11.5.mdx";
import LessonContent134 from "../../content/dsa/chapters/11/11.6.mdx";
import LessonContent135 from "../../content/dsa/chapters/11/11.7.mdx";
import LessonContent136 from "../../content/dsa/chapters/11/11.8.mdx";
import LessonContent137 from "../../content/dsa/chapters/11/11.9.mdx";
import LessonContent138 from "../../content/dsa/chapters/11/11.10.mdx";
import LessonContent139 from "../../content/dsa/chapters/11/11.11.mdx";
import LessonContent140 from "../../content/dsa/chapters/12/12.1.mdx";
import LessonContent141 from "../../content/dsa/chapters/12/12.2.mdx";
import LessonContent142 from "../../content/dsa/chapters/12/12.3.mdx";
import LessonContent143 from "../../content/dsa/chapters/12/12.4.mdx";
import LessonContent144 from "../../content/dsa/chapters/12/12.5.mdx";
import LessonContent145 from "../../content/dsa/chapters/12/12.6.mdx";
import LessonContent146 from "../../content/dsa/chapters/13/13.1.mdx";
import LessonContent147 from "../../content/dsa/chapters/13/13.2.mdx";
import LessonContent148 from "../../content/dsa/chapters/13/13.3.mdx";
import LessonContent149 from "../../content/dsa/chapters/13/13.4.mdx";
import LessonContent150 from "../../content/dsa/chapters/14/14.1.mdx";
import LessonContent151 from "../../content/dsa/chapters/14/14.2.mdx";
import LessonContent152 from "../../content/dsa/chapters/14/14.3.mdx";
import LessonContent153 from "../../content/dsa/chapters/14/14.4.mdx";
import LessonContent154 from "../../content/dsa/chapters/14/14.5.mdx";
import LessonContent155 from "../../content/dsa/chapters/14/14.6.mdx";
import LessonContent156 from "../../content/dsa/chapters/14/14.7.mdx";
import LessonContent157 from "../../content/dsa/chapters/14/14.8.mdx";
import LessonContent158 from "../../content/dsa/chapters/14/14.9.mdx";
import LessonContent159 from "../../content/dsa/chapters/14/14.10.mdx";
import LessonContent160 from "../../content/dsa/chapters/14/14.11.mdx";
import LessonContent161 from "../../content/dsa/chapters/14/14.12.mdx";
import LessonContent162 from "../../content/dsa/chapters/14/14.13.mdx";
import LessonContent163 from "../../content/dsa/chapters/14/14.14.mdx";
import LessonContent164 from "../../content/dsa/chapters/14/14.15.mdx";
import LessonContent165 from "../../content/dsa/chapters/14/14.16.mdx";
import LessonContent166 from "../../content/dsa/chapters/14/14.17.mdx";
import LessonContent167 from "../../content/dsa/chapters/14/14.18.mdx";
import LessonContent168 from "../../content/dsa/chapters/15/15.1.mdx";
import LessonContent169 from "../../content/dsa/chapters/15/15.2.mdx";
import LessonContent170 from "../../content/dsa/chapters/15/15.3.mdx";
import LessonContent171 from "../../content/dsa/chapters/15/15.4.mdx";
import LessonContent172 from "../../content/dsa/chapters/15/15.5.mdx";
import LessonContent173 from "../../content/dsa/chapters/15/15.6.mdx";
import LessonContent174 from "../../content/dsa/chapters/15/15.7.mdx";
import LessonContent175 from "../../content/dsa/chapters/15/15.8.mdx";
import LessonContent176 from "../../content/dsa/chapters/15/15.9.mdx";
import LessonContent177 from "../../content/dsa/chapters/15/15.10.mdx";
import LessonContent178 from "../../content/dsa/chapters/15/15.11.mdx";
import LessonContent179 from "../../content/dsa/chapters/15/15.12.mdx";
import LessonContent180 from "../../content/dsa/chapters/15/15.13.mdx";
import LessonContent181 from "../../content/dsa/chapters/15/15.14.mdx";
import LessonContent182 from "../../content/dsa/chapters/15/15.15.mdx";
import LessonContent183 from "../../content/dsa/chapters/16/16.1.mdx";
import LessonContent184 from "../../content/dsa/chapters/16/16.2.mdx";
import LessonContent185 from "../../content/dsa/chapters/16/16.3.mdx";
import LessonContent186 from "../../content/dsa/chapters/16/16.4.mdx";
import LessonContent187 from "../../content/dsa/chapters/16/16.5.mdx";
import LessonContent188 from "../../content/dsa/chapters/17/17.1.mdx";
import LessonContent189 from "../../content/dsa/chapters/17/17.2.mdx";
import LessonContent190 from "../../content/dsa/chapters/17/17.3.mdx";
import LessonContent191 from "../../content/dsa/chapters/17/17.4.mdx";
import LessonContent192 from "../../content/dsa/chapters/17/17.5.mdx";
import LessonContent193 from "../../content/dsa/chapters/17/17.6.mdx";
import LessonContent194 from "../../content/dsa/chapters/17/17.7.mdx";
import LessonContent195 from "../../content/dsa/chapters/17/17.8.mdx";
import LessonContent196 from "../../content/dsa/chapters/18/18.1.mdx";
import LessonContent197 from "../../content/dsa/chapters/18/18.2.mdx";
import LessonContent198 from "../../content/dsa/chapters/18/18.3.mdx";
import LessonContent199 from "../../content/dsa/chapters/18/18.4.mdx";
import LessonContent200 from "../../content/dsa/chapters/18/18.5.mdx";
import LessonContent201 from "../../content/dsa/chapters/18/18.6.mdx";
import LessonContent202 from "../../content/dsa/chapters/18/18.7.mdx";
import LessonContent203 from "../../content/dsa/chapters/18/18.8.mdx";
import LessonContent204 from "../../content/dsa/chapters/18/18.9.mdx";
import LessonContent205 from "../../content/dsa/chapters/18/18.10.mdx";
import LessonContent206 from "../../content/dsa/chapters/19/19.1.mdx";
import LessonContent207 from "../../content/dsa/chapters/19/19.2.mdx";
import LessonContent208 from "../../content/dsa/chapters/19/19.3.mdx";
import LessonContent209 from "../../content/dsa/chapters/19/19.4.mdx";
import LessonContent210 from "../../content/dsa/chapters/19/19.5.mdx";
import LessonContent211 from "../../content/dsa/chapters/19/19.6.mdx";
import LessonContent212 from "../../content/dsa/chapters/19/19.7.mdx";
import LessonContent213 from "../../content/dsa/chapters/19/19.8.mdx";
import LessonContent214 from "../../content/dsa/chapters/19/19.9.mdx";
import LessonContent215 from "../../content/dsa/chapters/20/20.1.mdx";
import LessonContent216 from "../../content/dsa/chapters/20/20.2.mdx";
import LessonContent217 from "../../content/dsa/chapters/20/20.3.mdx";
import LessonContent218 from "../../content/dsa/chapters/20/20.4.mdx";
import LessonContent219 from "../../content/dsa/chapters/20/20.5.mdx";
import LessonContent220 from "../../content/dsa/chapters/20/20.6.mdx";
import LessonContent221 from "../../content/dsa/chapters/20/20.7.mdx";
import LessonContent222 from "../../content/dsa/chapters/20/20.8.mdx";
import LessonContent223 from "../../content/dsa/chapters/21/21.1.mdx";
import LessonContent224 from "../../content/dsa/chapters/21/21.2.mdx";
import LessonContent225 from "../../content/dsa/chapters/21/21.3.mdx";

export const lessonContentModules: Record<string, ComponentType> = {
  "1.1": LessonContent1,
  "1.2": LessonContent2,
  "1.3": LessonContent3,
  "1.4": LessonContent4,
  "1.5": LessonContent5,
  "1.6": LessonContent6,
  "1.7": LessonContent7,
  "1.8": LessonContent8,
  "1.9": LessonContent9,
  "1.10": LessonContent10,
  "1.11": LessonContent11,
  "1.12": LessonContent12,
  "1.13": LessonContent13,
  "1.14": LessonContent14,
  "1.15": LessonContent15,
  "1.16": LessonContent16,
  "1.17": LessonContent17,
  "1.18": LessonContent18,
  "1.19": LessonContent19,
  "1.20": LessonContent20,
  "1.21": LessonContent21,
  "1.22": LessonContent22,
  "1.23": LessonContent23,
  "1.24": LessonContent24,
  "1.25": LessonContent25,
  "1.26": LessonContent26,
  "1.27": LessonContent27,
  "1.28": LessonContent28,
  "2.1": LessonContent29,
  "2.2": LessonContent30,
  "2.3": LessonContent31,
  "2.4": LessonContent32,
  "2.5": LessonContent33,
  "2.6": LessonContent34,
  "2.7": LessonContent35,
  "2.8": LessonContent36,
  "2.9": LessonContent37,
  "2.10": LessonContent38,
  "2.11": LessonContent39,
  "2.12": LessonContent40,
  "3.1": LessonContent41,
  "3.2": LessonContent42,
  "3.3": LessonContent43,
  "3.4": LessonContent44,
  "3.5": LessonContent45,
  "3.6": LessonContent46,
  "3.7": LessonContent47,
  "3.8": LessonContent48,
  "3.9": LessonContent49,
  "3.10": LessonContent50,
  "3.11": LessonContent51,
  "3.12": LessonContent52,
  "4.1": LessonContent53,
  "4.2": LessonContent54,
  "4.3": LessonContent55,
  "4.4": LessonContent56,
  "4.5": LessonContent57,
  "4.6": LessonContent58,
  "4.7": LessonContent59,
  "5.1": LessonContent60,
  "5.2": LessonContent61,
  "5.3": LessonContent62,
  "5.4": LessonContent63,
  "5.5": LessonContent64,
  "5.6": LessonContent65,
  "5.7": LessonContent66,
  "6.1": LessonContent67,
  "6.2": LessonContent68,
  "6.3": LessonContent69,
  "6.4": LessonContent70,
  "6.5": LessonContent71,
  "6.6": LessonContent72,
  "6.7": LessonContent73,
  "6.8": LessonContent74,
  "6.9": LessonContent75,
  "6.10": LessonContent76,
  "6.11": LessonContent77,
  "6.12": LessonContent78,
  "6.13": LessonContent79,
  "6.14": LessonContent80,
  "7.1": LessonContent81,
  "7.2": LessonContent82,
  "7.3": LessonContent83,
  "7.4": LessonContent84,
  "7.5": LessonContent85,
  "7.6": LessonContent86,
  "7.7": LessonContent87,
  "7.8": LessonContent88,
  "8.1": LessonContent89,
  "8.2": LessonContent90,
  "8.3": LessonContent91,
  "8.4": LessonContent92,
  "8.5": LessonContent93,
  "8.6": LessonContent94,
  "8.7": LessonContent95,
  "8.8": LessonContent96,
  "8.9": LessonContent97,
  "8.10": LessonContent98,
  "8.11": LessonContent99,
  "9.1": LessonContent100,
  "9.2": LessonContent101,
  "9.3": LessonContent102,
  "9.4": LessonContent103,
  "9.5": LessonContent104,
  "9.6": LessonContent105,
  "9.7": LessonContent106,
  "9.8": LessonContent107,
  "9.9": LessonContent108,
  "10.1": LessonContent109,
  "10.2": LessonContent110,
  "10.3": LessonContent111,
  "10.4": LessonContent112,
  "10.5": LessonContent113,
  "10.6": LessonContent114,
  "10.7": LessonContent115,
  "10.8": LessonContent116,
  "10.9": LessonContent117,
  "10.10": LessonContent118,
  "10.11": LessonContent119,
  "10.12": LessonContent120,
  "10.13": LessonContent121,
  "10.14": LessonContent122,
  "10.15": LessonContent123,
  "10.16": LessonContent124,
  "10.17": LessonContent125,
  "10.18": LessonContent126,
  "10.19": LessonContent127,
  "10.20": LessonContent128,
  "11.1": LessonContent129,
  "11.2": LessonContent130,
  "11.3": LessonContent131,
  "11.4": LessonContent132,
  "11.5": LessonContent133,
  "11.6": LessonContent134,
  "11.7": LessonContent135,
  "11.8": LessonContent136,
  "11.9": LessonContent137,
  "11.10": LessonContent138,
  "11.11": LessonContent139,
  "12.1": LessonContent140,
  "12.2": LessonContent141,
  "12.3": LessonContent142,
  "12.4": LessonContent143,
  "12.5": LessonContent144,
  "12.6": LessonContent145,
  "13.1": LessonContent146,
  "13.2": LessonContent147,
  "13.3": LessonContent148,
  "13.4": LessonContent149,
  "14.1": LessonContent150,
  "14.2": LessonContent151,
  "14.3": LessonContent152,
  "14.4": LessonContent153,
  "14.5": LessonContent154,
  "14.6": LessonContent155,
  "14.7": LessonContent156,
  "14.8": LessonContent157,
  "14.9": LessonContent158,
  "14.10": LessonContent159,
  "14.11": LessonContent160,
  "14.12": LessonContent161,
  "14.13": LessonContent162,
  "14.14": LessonContent163,
  "14.15": LessonContent164,
  "14.16": LessonContent165,
  "14.17": LessonContent166,
  "14.18": LessonContent167,
  "15.1": LessonContent168,
  "15.2": LessonContent169,
  "15.3": LessonContent170,
  "15.4": LessonContent171,
  "15.5": LessonContent172,
  "15.6": LessonContent173,
  "15.7": LessonContent174,
  "15.8": LessonContent175,
  "15.9": LessonContent176,
  "15.10": LessonContent177,
  "15.11": LessonContent178,
  "15.12": LessonContent179,
  "15.13": LessonContent180,
  "15.14": LessonContent181,
  "15.15": LessonContent182,
  "16.1": LessonContent183,
  "16.2": LessonContent184,
  "16.3": LessonContent185,
  "16.4": LessonContent186,
  "16.5": LessonContent187,
  "17.1": LessonContent188,
  "17.2": LessonContent189,
  "17.3": LessonContent190,
  "17.4": LessonContent191,
  "17.5": LessonContent192,
  "17.6": LessonContent193,
  "17.7": LessonContent194,
  "17.8": LessonContent195,
  "18.1": LessonContent196,
  "18.2": LessonContent197,
  "18.3": LessonContent198,
  "18.4": LessonContent199,
  "18.5": LessonContent200,
  "18.6": LessonContent201,
  "18.7": LessonContent202,
  "18.8": LessonContent203,
  "18.9": LessonContent204,
  "18.10": LessonContent205,
  "19.1": LessonContent206,
  "19.2": LessonContent207,
  "19.3": LessonContent208,
  "19.4": LessonContent209,
  "19.5": LessonContent210,
  "19.6": LessonContent211,
  "19.7": LessonContent212,
  "19.8": LessonContent213,
  "19.9": LessonContent214,
  "20.1": LessonContent215,
  "20.2": LessonContent216,
  "20.3": LessonContent217,
  "20.4": LessonContent218,
  "20.5": LessonContent219,
  "20.6": LessonContent220,
  "20.7": LessonContent221,
  "20.8": LessonContent222,
  "21.1": LessonContent223,
  "21.2": LessonContent224,
  "21.3": LessonContent225,
};
