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
import LessonContent29 from "../../content/dsa/chapters/01/1.29.mdx";
import LessonContent30 from "../../content/dsa/chapters/02/2.1.mdx";
import LessonContent31 from "../../content/dsa/chapters/02/2.2.mdx";
import LessonContent32 from "../../content/dsa/chapters/02/2.3.mdx";
import LessonContent33 from "../../content/dsa/chapters/02/2.4.mdx";
import LessonContent34 from "../../content/dsa/chapters/02/2.5.mdx";
import LessonContent35 from "../../content/dsa/chapters/02/2.6.mdx";
import LessonContent36 from "../../content/dsa/chapters/02/2.7.mdx";
import LessonContent37 from "../../content/dsa/chapters/02/2.8.mdx";
import LessonContent38 from "../../content/dsa/chapters/02/2.9.mdx";
import LessonContent39 from "../../content/dsa/chapters/02/2.10.mdx";
import LessonContent40 from "../../content/dsa/chapters/02/2.11.mdx";
import LessonContent41 from "../../content/dsa/chapters/02/2.12.mdx";
import LessonContent42 from "../../content/dsa/chapters/03/3.1.mdx";
import LessonContent43 from "../../content/dsa/chapters/03/3.2.mdx";
import LessonContent44 from "../../content/dsa/chapters/03/3.3.mdx";
import LessonContent45 from "../../content/dsa/chapters/03/3.4.mdx";
import LessonContent46 from "../../content/dsa/chapters/03/3.5.mdx";
import LessonContent47 from "../../content/dsa/chapters/03/3.6.mdx";
import LessonContent48 from "../../content/dsa/chapters/03/3.7.mdx";
import LessonContent49 from "../../content/dsa/chapters/03/3.8.mdx";
import LessonContent50 from "../../content/dsa/chapters/03/3.9.mdx";
import LessonContent51 from "../../content/dsa/chapters/03/3.10.mdx";
import LessonContent52 from "../../content/dsa/chapters/03/3.11.mdx";
import LessonContent53 from "../../content/dsa/chapters/03/3.12.mdx";
import LessonContent54 from "../../content/dsa/chapters/04/4.1.mdx";
import LessonContent55 from "../../content/dsa/chapters/04/4.2.mdx";
import LessonContent56 from "../../content/dsa/chapters/04/4.3.mdx";
import LessonContent57 from "../../content/dsa/chapters/04/4.4.mdx";
import LessonContent58 from "../../content/dsa/chapters/04/4.5.mdx";
import LessonContent59 from "../../content/dsa/chapters/04/4.6.mdx";
import LessonContent60 from "../../content/dsa/chapters/04/4.7.mdx";
import LessonContent61 from "../../content/dsa/chapters/05/5.1.mdx";
import LessonContent62 from "../../content/dsa/chapters/05/5.2.mdx";
import LessonContent63 from "../../content/dsa/chapters/05/5.3.mdx";
import LessonContent64 from "../../content/dsa/chapters/05/5.4.mdx";
import LessonContent65 from "../../content/dsa/chapters/05/5.5.mdx";
import LessonContent66 from "../../content/dsa/chapters/05/5.6.mdx";
import LessonContent67 from "../../content/dsa/chapters/05/5.7.mdx";
import LessonContent68 from "../../content/dsa/chapters/06/6.1.mdx";
import LessonContent69 from "../../content/dsa/chapters/06/6.2.mdx";
import LessonContent70 from "../../content/dsa/chapters/06/6.3.mdx";
import LessonContent71 from "../../content/dsa/chapters/06/6.4.mdx";
import LessonContent72 from "../../content/dsa/chapters/06/6.5.mdx";
import LessonContent73 from "../../content/dsa/chapters/06/6.6.mdx";
import LessonContent74 from "../../content/dsa/chapters/06/6.7.mdx";
import LessonContent75 from "../../content/dsa/chapters/06/6.8.mdx";
import LessonContent76 from "../../content/dsa/chapters/06/6.9.mdx";
import LessonContent77 from "../../content/dsa/chapters/06/6.10.mdx";
import LessonContent78 from "../../content/dsa/chapters/06/6.11.mdx";
import LessonContent79 from "../../content/dsa/chapters/06/6.12.mdx";
import LessonContent80 from "../../content/dsa/chapters/06/6.13.mdx";
import LessonContent81 from "../../content/dsa/chapters/06/6.14.mdx";
import LessonContent82 from "../../content/dsa/chapters/07/7.1.mdx";
import LessonContent83 from "../../content/dsa/chapters/07/7.2.mdx";
import LessonContent84 from "../../content/dsa/chapters/07/7.3.mdx";
import LessonContent85 from "../../content/dsa/chapters/07/7.4.mdx";
import LessonContent86 from "../../content/dsa/chapters/07/7.5.mdx";
import LessonContent87 from "../../content/dsa/chapters/07/7.6.mdx";
import LessonContent88 from "../../content/dsa/chapters/07/7.7.mdx";
import LessonContent89 from "../../content/dsa/chapters/07/7.8.mdx";
import LessonContent90 from "../../content/dsa/chapters/08/8.1.mdx";
import LessonContent91 from "../../content/dsa/chapters/08/8.2.mdx";
import LessonContent92 from "../../content/dsa/chapters/08/8.3.mdx";
import LessonContent93 from "../../content/dsa/chapters/08/8.4.mdx";
import LessonContent94 from "../../content/dsa/chapters/08/8.5.mdx";
import LessonContent95 from "../../content/dsa/chapters/08/8.6.mdx";
import LessonContent96 from "../../content/dsa/chapters/08/8.7.mdx";
import LessonContent97 from "../../content/dsa/chapters/08/8.8.mdx";
import LessonContent98 from "../../content/dsa/chapters/08/8.9.mdx";
import LessonContent99 from "../../content/dsa/chapters/08/8.10.mdx";
import LessonContent100 from "../../content/dsa/chapters/08/8.11.mdx";
import LessonContent101 from "../../content/dsa/chapters/09/9.1.mdx";
import LessonContent102 from "../../content/dsa/chapters/09/9.2.mdx";
import LessonContent103 from "../../content/dsa/chapters/09/9.3.mdx";
import LessonContent104 from "../../content/dsa/chapters/09/9.4.mdx";
import LessonContent105 from "../../content/dsa/chapters/09/9.5.mdx";
import LessonContent106 from "../../content/dsa/chapters/09/9.6.mdx";
import LessonContent107 from "../../content/dsa/chapters/09/9.7.mdx";
import LessonContent108 from "../../content/dsa/chapters/09/9.8.mdx";
import LessonContent109 from "../../content/dsa/chapters/09/9.9.mdx";
import LessonContent110 from "../../content/dsa/chapters/10/10.1.mdx";
import LessonContent111 from "../../content/dsa/chapters/10/10.2.mdx";
import LessonContent112 from "../../content/dsa/chapters/10/10.3.mdx";
import LessonContent113 from "../../content/dsa/chapters/10/10.4.mdx";
import LessonContent114 from "../../content/dsa/chapters/10/10.5.mdx";
import LessonContent115 from "../../content/dsa/chapters/10/10.6.mdx";
import LessonContent116 from "../../content/dsa/chapters/10/10.7.mdx";
import LessonContent117 from "../../content/dsa/chapters/10/10.8.mdx";
import LessonContent118 from "../../content/dsa/chapters/10/10.9.mdx";
import LessonContent119 from "../../content/dsa/chapters/10/10.10.mdx";
import LessonContent120 from "../../content/dsa/chapters/10/10.11.mdx";
import LessonContent121 from "../../content/dsa/chapters/10/10.12.mdx";
import LessonContent122 from "../../content/dsa/chapters/10/10.13.mdx";
import LessonContent123 from "../../content/dsa/chapters/10/10.14.mdx";
import LessonContent124 from "../../content/dsa/chapters/10/10.15.mdx";
import LessonContent125 from "../../content/dsa/chapters/10/10.16.mdx";
import LessonContent126 from "../../content/dsa/chapters/10/10.17.mdx";
import LessonContent127 from "../../content/dsa/chapters/10/10.18.mdx";
import LessonContent128 from "../../content/dsa/chapters/10/10.19.mdx";
import LessonContent129 from "../../content/dsa/chapters/10/10.20.mdx";
import LessonContent130 from "../../content/dsa/chapters/11/11.1.mdx";
import LessonContent131 from "../../content/dsa/chapters/11/11.2.mdx";
import LessonContent132 from "../../content/dsa/chapters/11/11.3.mdx";
import LessonContent133 from "../../content/dsa/chapters/11/11.4.mdx";
import LessonContent134 from "../../content/dsa/chapters/11/11.5.mdx";
import LessonContent135 from "../../content/dsa/chapters/11/11.6.mdx";
import LessonContent136 from "../../content/dsa/chapters/11/11.7.mdx";
import LessonContent137 from "../../content/dsa/chapters/11/11.8.mdx";
import LessonContent138 from "../../content/dsa/chapters/11/11.9.mdx";
import LessonContent139 from "../../content/dsa/chapters/11/11.10.mdx";
import LessonContent140 from "../../content/dsa/chapters/11/11.11.mdx";
import LessonContent141 from "../../content/dsa/chapters/12/12.1.mdx";
import LessonContent142 from "../../content/dsa/chapters/12/12.2.mdx";
import LessonContent143 from "../../content/dsa/chapters/12/12.3.mdx";
import LessonContent144 from "../../content/dsa/chapters/12/12.4.mdx";
import LessonContent145 from "../../content/dsa/chapters/12/12.5.mdx";
import LessonContent146 from "../../content/dsa/chapters/12/12.6.mdx";
import LessonContent147 from "../../content/dsa/chapters/13/13.1.mdx";
import LessonContent148 from "../../content/dsa/chapters/13/13.2.mdx";
import LessonContent149 from "../../content/dsa/chapters/13/13.3.mdx";
import LessonContent150 from "../../content/dsa/chapters/13/13.4.mdx";
import LessonContent151 from "../../content/dsa/chapters/14/14.1.mdx";
import LessonContent152 from "../../content/dsa/chapters/14/14.2.mdx";
import LessonContent153 from "../../content/dsa/chapters/14/14.3.mdx";
import LessonContent154 from "../../content/dsa/chapters/14/14.4.mdx";
import LessonContent155 from "../../content/dsa/chapters/14/14.5.mdx";
import LessonContent156 from "../../content/dsa/chapters/14/14.6.mdx";
import LessonContent157 from "../../content/dsa/chapters/14/14.7.mdx";
import LessonContent158 from "../../content/dsa/chapters/14/14.8.mdx";
import LessonContent159 from "../../content/dsa/chapters/14/14.9.mdx";
import LessonContent160 from "../../content/dsa/chapters/14/14.10.mdx";
import LessonContent161 from "../../content/dsa/chapters/14/14.11.mdx";
import LessonContent162 from "../../content/dsa/chapters/14/14.12.mdx";
import LessonContent163 from "../../content/dsa/chapters/14/14.13.mdx";
import LessonContent164 from "../../content/dsa/chapters/14/14.14.mdx";
import LessonContent165 from "../../content/dsa/chapters/14/14.15.mdx";
import LessonContent166 from "../../content/dsa/chapters/14/14.16.mdx";
import LessonContent167 from "../../content/dsa/chapters/14/14.17.mdx";
import LessonContent168 from "../../content/dsa/chapters/14/14.18.mdx";
import LessonContent169 from "../../content/dsa/chapters/15/15.1.mdx";
import LessonContent170 from "../../content/dsa/chapters/15/15.2.mdx";
import LessonContent171 from "../../content/dsa/chapters/15/15.3.mdx";
import LessonContent172 from "../../content/dsa/chapters/15/15.4.mdx";
import LessonContent173 from "../../content/dsa/chapters/15/15.5.mdx";
import LessonContent174 from "../../content/dsa/chapters/15/15.6.mdx";
import LessonContent175 from "../../content/dsa/chapters/15/15.7.mdx";
import LessonContent176 from "../../content/dsa/chapters/15/15.8.mdx";
import LessonContent177 from "../../content/dsa/chapters/15/15.9.mdx";
import LessonContent178 from "../../content/dsa/chapters/15/15.10.mdx";
import LessonContent179 from "../../content/dsa/chapters/15/15.11.mdx";
import LessonContent180 from "../../content/dsa/chapters/15/15.12.mdx";
import LessonContent181 from "../../content/dsa/chapters/15/15.13.mdx";
import LessonContent182 from "../../content/dsa/chapters/15/15.14.mdx";
import LessonContent183 from "../../content/dsa/chapters/15/15.15.mdx";
import LessonContent184 from "../../content/dsa/chapters/16/16.1.mdx";
import LessonContent185 from "../../content/dsa/chapters/16/16.2.mdx";
import LessonContent186 from "../../content/dsa/chapters/16/16.3.mdx";
import LessonContent187 from "../../content/dsa/chapters/16/16.4.mdx";
import LessonContent188 from "../../content/dsa/chapters/16/16.5.mdx";
import LessonContent189 from "../../content/dsa/chapters/17/17.1.mdx";
import LessonContent190 from "../../content/dsa/chapters/17/17.2.mdx";
import LessonContent191 from "../../content/dsa/chapters/17/17.3.mdx";
import LessonContent192 from "../../content/dsa/chapters/17/17.4.mdx";
import LessonContent193 from "../../content/dsa/chapters/17/17.5.mdx";
import LessonContent194 from "../../content/dsa/chapters/17/17.6.mdx";
import LessonContent195 from "../../content/dsa/chapters/17/17.7.mdx";
import LessonContent196 from "../../content/dsa/chapters/17/17.8.mdx";
import LessonContent197 from "../../content/dsa/chapters/18/18.1.mdx";
import LessonContent198 from "../../content/dsa/chapters/18/18.2.mdx";
import LessonContent199 from "../../content/dsa/chapters/18/18.3.mdx";
import LessonContent200 from "../../content/dsa/chapters/18/18.4.mdx";
import LessonContent201 from "../../content/dsa/chapters/18/18.5.mdx";
import LessonContent202 from "../../content/dsa/chapters/18/18.6.mdx";
import LessonContent203 from "../../content/dsa/chapters/18/18.7.mdx";
import LessonContent204 from "../../content/dsa/chapters/18/18.8.mdx";
import LessonContent205 from "../../content/dsa/chapters/18/18.9.mdx";
import LessonContent206 from "../../content/dsa/chapters/18/18.10.mdx";
import LessonContent207 from "../../content/dsa/chapters/19/19.1.mdx";
import LessonContent208 from "../../content/dsa/chapters/19/19.2.mdx";
import LessonContent209 from "../../content/dsa/chapters/19/19.3.mdx";
import LessonContent210 from "../../content/dsa/chapters/19/19.4.mdx";
import LessonContent211 from "../../content/dsa/chapters/19/19.5.mdx";
import LessonContent212 from "../../content/dsa/chapters/19/19.6.mdx";
import LessonContent213 from "../../content/dsa/chapters/19/19.7.mdx";
import LessonContent214 from "../../content/dsa/chapters/19/19.8.mdx";
import LessonContent215 from "../../content/dsa/chapters/19/19.9.mdx";
import LessonContent216 from "../../content/dsa/chapters/20/20.1.mdx";
import LessonContent217 from "../../content/dsa/chapters/20/20.2.mdx";
import LessonContent218 from "../../content/dsa/chapters/20/20.3.mdx";
import LessonContent219 from "../../content/dsa/chapters/20/20.4.mdx";
import LessonContent220 from "../../content/dsa/chapters/20/20.5.mdx";
import LessonContent221 from "../../content/dsa/chapters/20/20.6.mdx";
import LessonContent222 from "../../content/dsa/chapters/20/20.7.mdx";
import LessonContent223 from "../../content/dsa/chapters/20/20.8.mdx";
import LessonContent224 from "../../content/dsa/chapters/21/21.1.mdx";
import LessonContent225 from "../../content/dsa/chapters/21/21.2.mdx";
import LessonContent226 from "../../content/dsa/chapters/21/21.3.mdx";
import LessonContent227 from "../../content/dsa/chapters/21/21.4.mdx";
import LessonContent228 from "../../content/dsa/chapters/21/21.5.mdx";
import LessonContent229 from "../../content/dsa/chapters/21/21.6.mdx";
import LessonContent230 from "../../content/dsa/chapters/21/21.7.mdx";
import LessonContent231 from "../../content/dsa/chapters/21/21.8.mdx";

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
  "1.29": LessonContent29,
  "2.1": LessonContent30,
  "2.2": LessonContent31,
  "2.3": LessonContent32,
  "2.4": LessonContent33,
  "2.5": LessonContent34,
  "2.6": LessonContent35,
  "2.7": LessonContent36,
  "2.8": LessonContent37,
  "2.9": LessonContent38,
  "2.10": LessonContent39,
  "2.11": LessonContent40,
  "2.12": LessonContent41,
  "3.1": LessonContent42,
  "3.2": LessonContent43,
  "3.3": LessonContent44,
  "3.4": LessonContent45,
  "3.5": LessonContent46,
  "3.6": LessonContent47,
  "3.7": LessonContent48,
  "3.8": LessonContent49,
  "3.9": LessonContent50,
  "3.10": LessonContent51,
  "3.11": LessonContent52,
  "3.12": LessonContent53,
  "4.1": LessonContent54,
  "4.2": LessonContent55,
  "4.3": LessonContent56,
  "4.4": LessonContent57,
  "4.5": LessonContent58,
  "4.6": LessonContent59,
  "4.7": LessonContent60,
  "5.1": LessonContent61,
  "5.2": LessonContent62,
  "5.3": LessonContent63,
  "5.4": LessonContent64,
  "5.5": LessonContent65,
  "5.6": LessonContent66,
  "5.7": LessonContent67,
  "6.1": LessonContent68,
  "6.2": LessonContent69,
  "6.3": LessonContent70,
  "6.4": LessonContent71,
  "6.5": LessonContent72,
  "6.6": LessonContent73,
  "6.7": LessonContent74,
  "6.8": LessonContent75,
  "6.9": LessonContent76,
  "6.10": LessonContent77,
  "6.11": LessonContent78,
  "6.12": LessonContent79,
  "6.13": LessonContent80,
  "6.14": LessonContent81,
  "7.1": LessonContent82,
  "7.2": LessonContent83,
  "7.3": LessonContent84,
  "7.4": LessonContent85,
  "7.5": LessonContent86,
  "7.6": LessonContent87,
  "7.7": LessonContent88,
  "7.8": LessonContent89,
  "8.1": LessonContent90,
  "8.2": LessonContent91,
  "8.3": LessonContent92,
  "8.4": LessonContent93,
  "8.5": LessonContent94,
  "8.6": LessonContent95,
  "8.7": LessonContent96,
  "8.8": LessonContent97,
  "8.9": LessonContent98,
  "8.10": LessonContent99,
  "8.11": LessonContent100,
  "9.1": LessonContent101,
  "9.2": LessonContent102,
  "9.3": LessonContent103,
  "9.4": LessonContent104,
  "9.5": LessonContent105,
  "9.6": LessonContent106,
  "9.7": LessonContent107,
  "9.8": LessonContent108,
  "9.9": LessonContent109,
  "10.1": LessonContent110,
  "10.2": LessonContent111,
  "10.3": LessonContent112,
  "10.4": LessonContent113,
  "10.5": LessonContent114,
  "10.6": LessonContent115,
  "10.7": LessonContent116,
  "10.8": LessonContent117,
  "10.9": LessonContent118,
  "10.10": LessonContent119,
  "10.11": LessonContent120,
  "10.12": LessonContent121,
  "10.13": LessonContent122,
  "10.14": LessonContent123,
  "10.15": LessonContent124,
  "10.16": LessonContent125,
  "10.17": LessonContent126,
  "10.18": LessonContent127,
  "10.19": LessonContent128,
  "10.20": LessonContent129,
  "11.1": LessonContent130,
  "11.2": LessonContent131,
  "11.3": LessonContent132,
  "11.4": LessonContent133,
  "11.5": LessonContent134,
  "11.6": LessonContent135,
  "11.7": LessonContent136,
  "11.8": LessonContent137,
  "11.9": LessonContent138,
  "11.10": LessonContent139,
  "11.11": LessonContent140,
  "12.1": LessonContent141,
  "12.2": LessonContent142,
  "12.3": LessonContent143,
  "12.4": LessonContent144,
  "12.5": LessonContent145,
  "12.6": LessonContent146,
  "13.1": LessonContent147,
  "13.2": LessonContent148,
  "13.3": LessonContent149,
  "13.4": LessonContent150,
  "14.1": LessonContent151,
  "14.2": LessonContent152,
  "14.3": LessonContent153,
  "14.4": LessonContent154,
  "14.5": LessonContent155,
  "14.6": LessonContent156,
  "14.7": LessonContent157,
  "14.8": LessonContent158,
  "14.9": LessonContent159,
  "14.10": LessonContent160,
  "14.11": LessonContent161,
  "14.12": LessonContent162,
  "14.13": LessonContent163,
  "14.14": LessonContent164,
  "14.15": LessonContent165,
  "14.16": LessonContent166,
  "14.17": LessonContent167,
  "14.18": LessonContent168,
  "15.1": LessonContent169,
  "15.2": LessonContent170,
  "15.3": LessonContent171,
  "15.4": LessonContent172,
  "15.5": LessonContent173,
  "15.6": LessonContent174,
  "15.7": LessonContent175,
  "15.8": LessonContent176,
  "15.9": LessonContent177,
  "15.10": LessonContent178,
  "15.11": LessonContent179,
  "15.12": LessonContent180,
  "15.13": LessonContent181,
  "15.14": LessonContent182,
  "15.15": LessonContent183,
  "16.1": LessonContent184,
  "16.2": LessonContent185,
  "16.3": LessonContent186,
  "16.4": LessonContent187,
  "16.5": LessonContent188,
  "17.1": LessonContent189,
  "17.2": LessonContent190,
  "17.3": LessonContent191,
  "17.4": LessonContent192,
  "17.5": LessonContent193,
  "17.6": LessonContent194,
  "17.7": LessonContent195,
  "17.8": LessonContent196,
  "18.1": LessonContent197,
  "18.2": LessonContent198,
  "18.3": LessonContent199,
  "18.4": LessonContent200,
  "18.5": LessonContent201,
  "18.6": LessonContent202,
  "18.7": LessonContent203,
  "18.8": LessonContent204,
  "18.9": LessonContent205,
  "18.10": LessonContent206,
  "19.1": LessonContent207,
  "19.2": LessonContent208,
  "19.3": LessonContent209,
  "19.4": LessonContent210,
  "19.5": LessonContent211,
  "19.6": LessonContent212,
  "19.7": LessonContent213,
  "19.8": LessonContent214,
  "19.9": LessonContent215,
  "20.1": LessonContent216,
  "20.2": LessonContent217,
  "20.3": LessonContent218,
  "20.4": LessonContent219,
  "20.5": LessonContent220,
  "20.6": LessonContent221,
  "20.7": LessonContent222,
  "20.8": LessonContent223,
  "21.1": LessonContent224,
  "21.2": LessonContent225,
  "21.3": LessonContent226,
  "21.4": LessonContent227,
  "21.5": LessonContent228,
  "21.6": LessonContent229,
  "21.7": LessonContent230,
  "21.8": LessonContent231,
};
