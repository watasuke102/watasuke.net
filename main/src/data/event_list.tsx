// watasuke.net
// CopyRight (c) 2021-2026 watasuke
//
// Email  : <watasuke102@gmail.com>
// Twitter: @watasuke1024
// This software is released under the MIT or MIT SUSHI-WARE License.
import {work_list} from './work_list';

export interface Date {
  month: number;
  day: number;
}

export type Period =
  | undefined
  | {
      kind: 'day';
      date: Date;
    }
  | {
      kind: 'doing';
      begin: Date;
    }
  | {
      kind: 'period';
      begin: Date;
      end: Date;
    };

export type Event = {
  title: string;
  subtitle: string;
  period: Period;
} & (
  | {
      category: 'General' | 'Event' | 'Talk';
      body: string | null;
    }
  | {
      category: 'Work';
      key: keyof typeof work_list;
    }
);

export function gen_event_list(lang: 'ja' | 'en'): Record<string, Event[]> {
  const ja = lang !== 'en';
  return {
    '2019': [
      {
        // U-22への提出日
        period: {kind: 'day', date: {month: 8, day: 15}},
        category: 'Work',
        title: 'MarkStudy',
        subtitle: ja ? '学習特化テキストエディタ' : 'text editor for study',
        key: 'markstudy',
      },
      {
        // "完成" ツイートをした日
        period: {kind: 'day', date: {month: 8, day: 26}},
        category: 'Work',
        title: ja ? 'Arduinoで時計を作成する' : 'Create the clock by Arduino',
        subtitle: ja ? '夏休みの自由研究' : 'Research of summer vacation',
        key: 'arduino_clock',
      },
      {
        period: {kind: 'day', date: {month: 10, day: 25}},
        category: 'Work',
        title: 'STG',
        subtitle: ja
          ? '文化祭用のシューティングゲーム'
          : 'Shooting Game for School festival',
        key: 'school_fest_stg',
      },
    ],
    '2020': [
      {
        period: {kind: 'day', date: {month: 4, day: 1}},
        category: 'General',
        title: ja
          ? '宇部高専 入学'
          : 'Enter National Institute of Technology, Ube College',
        subtitle: ja
          ? '制御情報工学科'
          : 'Department of Intelligent System Engineering',
        body: '',
      },
      {
        // join to Fascode
        period: {kind: 'doing', begin: {month: 5, day: 11}},
        category: 'Work',
        title: 'Alter Linux (i3wm edition)',
        subtitle: ja
          ? 'Arch Linuxベースの国産Linuxディストリビューション'
          : 'Arch Linux derived Linux distribution made in Japan',
        key: 'alterlinux',
      },
      {
        period: undefined,
        category: 'Work',
        title: 'ExpNote',
        subtitle: ja
          ? '簡易的な所持金管理アプリ'
          : 'A simple household account book',
        key: 'expnote',
      },
      {
        period: {kind: 'day', date: {month: 10, day: 31}},
        category: 'Talk',
        title: ja ? '第1回 限界LT feat.Fascode' : '1st 限界LT feat.Fascode',
        subtitle: ja ? 'LT「Flutterはいいぞ」' : 'LT "Flutterはいいぞ"',
        body: ja
          ? `
ExpNoteの開発を経てFlutterを布教したくなったので、LTで雑に布教しました。

- [スライド](/slides#what-is-flutter)
- [発表の様子 (YouTube)](https://www.youtube.com/live/LetsnbqNA-U?feature=share&t=12701)
`
          : `
Lightning Talk to roughly recommend Flutter.

- [Slides](/slides#what-is-flutter)
- [Presentation Video (YouTube)](https://www.youtube.com/live/LetsnbqNA-U?feature=share&t=12701)
`,
      },
      {
        // initial commit
        period: {kind: 'doing', begin: {month: 12, day: 19}},
        category: 'Work',
        title: 'TAGether',
        subtitle: ja
          ? 'テスト対策問題の共有サービス'
          : 'Service to share self-made exam',
        key: 'tagether',
      },
    ],
    '2021': [
      {
        period: {kind: 'day', date: {month: 9, day: 5}},
        category: 'Work',
        title: 'TimeTree-NoticeBot',
        subtitle: ja
          ? 'TimeTreeの予定をDiscordに通知'
          : 'Notify schedule on TimeTree',
        key: 'timetree_noticebot',
      },
      {
        period: {kind: 'day', date: {month: 12, day: 5}},
        category: 'Work',
        title: 'discord-voicechat-notice',
        subtitle: ja ? 'VCの様子を通知' : 'Notify VC status',
        key: 'discord_voicechat_notice',
      },
    ],
    '2022': [
      {
        // 未踏Ad 契約期間
        period: {
          kind: 'period',
          begin: {month: 7, day: 4},
          end: {month: 2, day: 28},
        },
        category: 'Work',
        title: 'Zwin : XR windowing system',
        subtitle: ja
          ? '2022年度 未踏アドバンスト事業採択'
          : '2022 Mitou Advanced',
        key: 'zwin',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 8, day: 8},
          end: {month: 8, day: 12},
        },
        category: 'Event',
        title: ja
          ? 'セキュリティ・キャンプ 全国大会 2022'
          : 'Security Camp 2022',
        subtitle: ja
          ? 'Y4 RISC-V CPU自作ゼミ'
          : 'Y4 RISC-V CPU selfmade seminar',
        body: ja
          ? `
CPU自作ゼミで、RISC-V CPUをFPGA上に実装しました。
講義中はUARTの実装・キャラクタLCDの制御・HDMI出力を行いました。

- [CPUの実装 (GitHub)](https://github.com/watasuke102/seccamp_2022_riscv_cpu)
- [成果報告時に用いたスライド](/slides#seccamp22-y4-report)
- [応募課題晒し](https://watasuke.net/blog/article/seccamp-2022-app-publish/)
- [感想](https://watasuke.net/blog/article/the-end-of-security-camp/)
`
          : `
Implementing RISC-V CPU on FPGA.
I implemented UART, character LCD operation, HDMI output.

- [CPU implementation (GitHub)](https://github.com/watasuke102/seccamp_2022_riscv_cpu)
- [Slides for final result presentation](/slides#seccamp22-y4-report)
- [my application](https://watasuke.net/blog/article/seccamp-2022-app-publish/)
- [my thoughts (blog)](https://watasuke.net/blog/article/the-end-of-security-camp/)
`,
      },
      {
        period: {kind: 'day', date: {month: 8, day: 8}},
        category: 'Talk',
        title: ja
          ? 'セキュリティ・キャンプ 2022 LT大会'
          : 'Security Camp 2022 LT',
        subtitle: ja
          ? 'LT 「身内限定で自作サービスを公開するのかなり良いよ」'
          : 'LT "身内限定で自作サービスを公開するのかなり良いよ"',
        body: ja
          ? `
セキュリティ・キャンプ 2022のプログラムとしてLT大会が開催され、
そこでTAGetherについて紹介しました。

[スライド](/slides#sharing-self-made-services-with-friends-is-great)
`
          : `
Lightning Talk event is held by Security Camp 2022, and I introduced about TAGether.

[Slide](/slides#sharing-self-made-services-with-friends-is-great)
`,
      },
      {
        // プレゼン実施日
        period: {kind: 'day', date: {month: 9, day: 18}},
        category: 'Event',
        title: ja ? '技育展 2022' : 'Geekten 2022',
        subtitle: 'TAGether / Zwin',
        body: ja
          ? `
「世の中を便利にする」テーマでTAGetherを、「開発/スキル支援」テーマで Zwin （当時ZIGEN）をそれぞれ紹介しました。

Zwinは当該テーマにおいて最優秀賞を獲得しました。

- [TAGetherの発表スライド](/slides#geektern22-tagether)
`
          : `
Introduce TAGether in "Make the world more convenience" theme,
Zwin (ZIGEN at that time) in "Workelopment/Skill assist" theme.

Zwin won at that theme.

- [Presentation slides of TAGether](/slides#geektern22-tagether)
`,
      },
    ],
    '2023': [
      {
        period: {
          kind: 'period',
          begin: {month: 2, day: 13},
          end: {month: 2, day: 17},
        },
        category: 'Event',
        title: 'Global Cybersecurity Camp 2023 Singapore',
        subtitle: ja ? 'チューター' : 'Tutor',
        body: ja
          ? `
チューターとして参加し、受講生の支援・グループワークのモデレーションを行いました。

[感想](https://watasuke.net/blog/article/gcc2023-attend/)
`
          : `
Join as staff, and assist student / moderate groupwork.

[my thoughts (blog)](https://watasuke.net/blog/article/gcc2023-attend/)
`,
      },
      {
        period: {
          kind: 'period',
          begin: {month: 3, day: 4},
          end: {month: 4, day: 1},
        },
        category: 'Event',
        title: ja ? '台湾留学' : 'Internship in Taiwan',
        subtitle: ja ? '国立聯合大学' : 'National United University',
        body: ja
          ? `
台湾の国立聯合大学に留学し、画像処理に関する研究を行いました。

- [研究成果](https://github.com/watasuke102/measure-vehicle-distance)
- [感想](https://watasuke.net/blog/article/internship-in-taiwan-nuu/)
`
          : `
Go to National United University in Taiwan, do the research about Image Processing.

- [research results](https://github.com/watasuke102/measure-vehicle-distance)
- [my thoughts (blog)](https://watasuke.net/blog/article/internship-in-taiwan-nuu/)
`,
      },
      {
        period: {
          kind: 'period',
          begin: {month: 5, day: 27},
          end: {month: 6, day: 9},
        },
        title: 'ImGrate',
        subtitle: ja
          ? 'お気に入りとコメントで即座に評価される画像ギャラリー'
          : 'Image gallery that is immediately rated by favorites and comments',
        category: 'Work',
        key: 'imgrate',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 8, day: 7},
          end: {month: 8, day: 11},
        },
        category: 'Event',
        title: ja ? 'セキュリティ・ネクストキャンプ 2023' : 'Security Nextcamp',
        subtitle: ja ? '受講生' : 'Student',
        body: ja
          ? `
受講生として参加しました。

- [応募課題晒し](https://watasuke.net/blog/article/nextcamp-23-app-revealing/)
- [感想](https://watasuke.net/blog/article/the-end-of-nextcamp-23/)
`
          : `
I participated as a student.

- [my application](https://watasuke.net/blog/article/nextcamp-23-app-revealing/)
- [my thoughts (blog](https://watasuke.net/blog/article/the-end-of-nextcamp-23/)
`,
      },
      {
        period: {kind: 'day', date: {month: 8, day: 10}},
        category: 'Talk',
        title: ja
          ? 'セキュリティ・キャンプ 2023 LT大会'
          : 'Security Camp 2023 LT',
        subtitle: 'LT 「watasuke.netを支える技術」',
        body: ja
          ? `
セキュリティ・キャンプ 2023のLT大会で、watasuke.netについて紹介しました。

[スライド](/slides#technologies-behind-watasuke-net)
`
          : `
Introduced about watasuke.net in the Lightning Talk event held by Security Camp 2023.

[Slides](/slides#technologies-behind-watasuke-net)
`,
      },
      {
        period: {
          kind: 'period',
          begin: {month: 8, day: 21},
          end: {month: 9, day: 26},
        },
        category: 'Event',
        title: ja ? 'マレーシア留学' : 'Internship in Malaysia',
        subtitle: ja ? 'マラ工科大学' : 'Universiti Teknologi MARA',
        body: ja
          ? 'マラ工科大学でIoTに関する研究を行いました。'
          : 'I did the research about Iot in UiTM.',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 10, day: 21},
          end: {month: 10, day: 22},
        },
        category: 'Event',
        title: 'CAPCOM Hackathon',
        subtitle: ja ? 'インターンシップ' : 'internship',
        body: ja
          ? `
大阪で開催されたCAPCOM Hackathonに参加し、Unityを用いたゲーム開発を行いました。

[感想](https://watasuke.net/blog/article/participated-in-capcom-hackathon/)
`
          : `
I participated in CAPCOM Hackathon at Osaka, and developed a game using Unity.

[my thoughts (blog)](https://watasuke.net/blog/article/participated-in-capcom-hackathon/)
`,
      },
      {
        period: {
          kind: 'period',
          begin: {month: 11, day: 18},
          end: {month: 11, day: 19},
        },
        category: 'Work',
        title: ja ? '宇部高専 第60回高専祭' : '60th NITUC Fes',
        subtitle: ja ? '広報部長' : 'Public Relations Manager',
        key: 'nituc_fes2023',
      },
    ],
    '2024': [
      {
        period: {
          kind: 'period',
          begin: {month: 4, day: 14},
          end: {month: 4, day: 21},
        },
        title: 'Remind4F',
        subtitle: ja
          ? 'イベントまでの日数をリマインドするDiscord Bot'
          : 'Discord Bot that reminds users of remaining days for events',
        category: 'Work',
        key: 'remind4f',
      },
      {
        period: {kind: 'day', date: {month: 6, day: 25}},
        category: 'Talk',
        title: ja
          ? '宇部高専 リサーチワークショップ (2024)'
          : 'NITUC Research Workshop (2024)',
        subtitle: '「学生向け事業のすゝめ」',
        body: ja
          ? `
宇部高専の1年生が受講する授業「リサーチワークショップ」において、「学生向け事業のすゝめ」というタイトルで発表を行いました。セキュリティ・キャンプや未踏ジュニアなどを紹介し、応募の際に心がけると良いことを説明しました。

- [発表スライド](/slides#introducing-programs-for-students)
- [学生向け事業](https://pkm.watasuke.net/notes/%E5%AD%A6%E7%94%9F%E5%90%91%E3%81%91%E4%BA%8B%E6%A5%AD)
`
          : `
I talked titled "学生向け事業のすゝめ" (Invitation of students-targeted project) at class "Research Workshop", which is for 1st grade students of NITUC. I introduced projects such as Security Camp and Mitou Junior, and descibed what to keep in mind when applying for them.
          
- [Presentation slides](/slides#introducing-programs-for-students)
- [学生向け事業](https://pkm.watasuke.net/notes/%E5%AD%A6%E7%94%9F%E5%90%91%E3%81%91%E4%BA%8B%E6%A5%AD)
          `,
      },
      {
        period: {kind: 'day', date: {month: 8, day: 30}}, // Tweet date: https://x.com/Watasuke102/status/1829492560295047609
        category: 'Work',
        title: 'Settlang',
        subtitle: ja ? 'プログラミング言語' : 'Programming language',
        key: 'settlang',
      },
      {
        period: {
          kind: 'day',
          date: {month: 11, day: 5},
        },
        category: 'Talk',
        title: ja ? '宇部高専 進学講話' : 'Talk about going to university',
        subtitle: '「進学は情報収集が9割」&「受験対策まとめ」',
        body: ja
          ? `
宇部高専の1～3年生に向け、進学講話を行いました。1・2年生には「進学は情報収集が9割」というタイトルで、進路全般についてのアドバイスを行いました。3年生には「受験対策まとめ」というタイトルで、受験勉強やTOEIC対策についてのアドバイスを行いました。

- [スライド「進学は情報収集が9割」（1年生用）](/slides#information-gathering-for-further-education-first-year)
- [スライド「進学は情報収集が9割」（2年生用）](/slides#information-gathering-for-further-education-second-year)
- [スライド「受験対策まとめ」（3年生用）](/slides#exam-preparation-summary)
- [高専からの編入学について](https://pkm.watasuke.net/notes/%E9%AB%98%E5%B0%82%E3%81%8B%E3%82%89%E3%81%AE%E7%B7%A8%E5%85%A5%E5%AD%A6%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
`
          : `
I talked about going to university from Kosen for 1st to 3rd grade students of NITUC. For 1st and 2nd grade students, I talked titled "進学は情報収集が9割" (90% of going to university is information gathering), giving advice about general career paths. For 3rd grade students, I talked titled "受験対策まとめ" (Summary of exam preparation), giving advice about study for the entrance exam and TOEIC preparation.
          
- [Slides "進学は情報収集が9割" (for 1st grade)](/slides#information-gathering-for-further-education-first-year)
- [Slides "進学は情報収集が9割" (for 2nd grade)](/slides#information-gathering-for-further-education-second-year)
- [Slides "受験対策まとめ" (for 3rd grade)](/slides#exam-preparation-summary)
- [高専からの編入学について](https://pkm.watasuke.net/notes/%E9%AB%98%E5%B0%82%E3%81%8B%E3%82%89%E3%81%AE%E7%B7%A8%E5%85%A5%E5%AD%A6%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
          `,
      },
      {
        period: {
          kind: 'period',
          begin: {month: 11, day: 9},
          end: {month: 11, day: 10},
        },
        category: 'Work',
        title: ja ? '宇部高専 第61回高専祭' : '61th NITUC Fes',
        subtitle: ja ? 'Webサイト制作' : 'Workeloping Website',
        key: 'nituc_fes2024',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 11, day: 14},
          end: {month: 11, day: 15},
        },
        category: 'Event',
        title: 'CODE BLUE 2024',
        subtitle: ja ? '学生スタッフ' : 'Student Volunteer',
        body: ja
          ? `
CODE BLUE 2024 に学生スタッフとして参加しました。

[感想](https://watasuke.net/blog/article/codeblue-2024-as-sv/)
`
          : `
I participated in CODE BLUE 2024 as a Student Volunteer.

[my thoughts (blog)](https://watasuke.net/blog/article/codeblue-2024-as-sv/)
`,
      },
    ],
    '2025': [
      {
        period: {
          kind: 'period',
          begin: {month: 1, day: 7},
          end: {month: 2, day: 4}, // graduate research presentation day
        },
        category: 'Work',
        title: 'yaza',
        subtitle: ja
          ? 'XREAL Air 2向けwindowing system'
          : 'Windowing system for XREAL Air 2',
        key: 'yaza',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 3, day: 5},
          end: {month: 3, day: 14},
        },
        category: 'Event',
        title: 'PIXIV SPRING BOOT CAMP 2025',
        subtitle: ja
          ? 'pixiv ウェブエンジニアリングコース'
          : 'pixiv Web Engineering Course',
        body: ja
          ? `
ピクシブ株式会社が開催するインターンシップに参加し、PHPの静的解析や自動リファクタリングに関連したタスクを行いました。

[感想](https://watasuke.net/blog/article/joined-pixiv-spring-internship-2025/)
`
          : `
I participated in an internship by pixiv Inc. and did the tasks related to static analysis and automatic refactoring of PHP.

[my thoughts (blog)](https://watasuke.net/blog/article/joined-pixiv-spring-internship-2025/)
`,
      },
      {
        period: {kind: 'day', date: {month: 4, day: 1}},
        category: 'General',
        title: ja
          ? '筑波大学 3年次編入'
          : 'Transfer to University of Tsukuba as junior',
        subtitle: ja
          ? '情報学群 情報メディア創成学類'
          : 'School of Informatics, college of Media Arts, Science and Technology',
        body: '',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 8, day: 11},
          end: {month: 8, day: 15},
        },
        category: 'Event',
        title: ja ? 'セキュリティ・キャンプ 2025' : 'Security Camp 2025',
        subtitle: ja ? '全国大会 Lゼミ チューター' : 'L seminar Tutor',
        body: ja
          ? `
Lゼミのチューターとして参加しました。主にL4「Cコンパイラゼミ」において受講者のデバッグや設計に関する支援を行いました。
`
          : `
I participated as a tutor of L seminar, mainly L4 "C Compiler Seminar". I supported students about debugging and design.
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 8, day: 14},
        },
        category: 'Talk',
        title: ja
          ? 'セキュリティ・キャンプ 2025 LT大会'
          : 'Security Camp 2025 LT',
        subtitle: 'LT "純粋関数型言語 Idris で 「正しい」プログラムを書く"',
        body: ja
          ? `
セキュリティ・キャンプ 2025のLT大会で、プログラミング言語Idrisを紹介するLT発表を行いました。

[スライド](/slides#writing-correct-programs-in-idris)
`
          : `
I introduced about the programming language Idris in the Lightning Talk event held by Security Camp 2025.

[Slides](/slides#writing-correct-programs-in-idris)
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 11, day: 28},
        },
        category: 'Talk',
        title: 'Terminal Night #1',
        subtitle: '"作業環境の可搬性を高めるCLI"',
        body: ja
          ? `
ターミナル・CLI環境に関連した知見を共有するイベント 「Terminal Night #1」 にて、「作業環境の可搬性を高めるCLI」というタイトルで発表を行いました。

[スライド](/slides#cli-for-portable-work-environment)
`
          : `
I talked about my CLI environment in the event "Terminal Night #1", which shares knowledge related to terminal and CLI environment.

[Slides](/slides#cli-for-portable-work-environment)
`,
      },
    ],
    '2026': [
      {
        period: {
          kind: 'day',
          date: {month: 1, day: 30},
        },
        category: 'Event',
        title: ja
          ? '筑波大学情報学群 組み込み技術キャンパスOJT'
          : 'Campus OJT in University of Tsukuba',
        subtitle: ja
          ? 'ハードウェアレンダリングを行うLinuxウィンドウマネージャ'
          : 'Linux window manager with hardware rendering',
        body: ja
          ? `
筑波大学の情報学群にて開講される授業「組み込み技術キャンパスOJT（COJT）」のハードウェアコースを履修し、1年にわたって System Verilog を用いた回路設計について学びました。

年度末に行われた成果発表会では、「ハードウェアレンダリングを行うLinuxウィンドウマネージャ」というタイトルで発表を行いました。

![授業課題を実行している様子。FPGAから出力されたカラーバーのような映像がモニターに出力されている](/works/cojt/pattern.avif)
![発表している様子](/works/cojt/presentation.avif)

- [発表動画 (YouTube)](https://youtu.be/rrmmJRnIuxc?si=jj24hqZN77OQDqlx&t=938)
- [作成したコンポジタのGitHubリポジトリ](https://github.com/watasuke102/cojt-compositor)
- [スライド](/slides#cojt-linux-window-manager-with-hardware-rendering)
`
          : `
I took a course "Campus OJT (COJT)" at University of Tsukuba, and learned about circuit design using System Verilog for one year.

At the final presentation, I talked titled "Linux window manager with hardware rendering".

- [Presentation Video (YouTube)](https://youtu.be/rrmmJRnIuxc?si=jj24hqZN77OQDqlx&t=938)
- [The GitHub repository of the compositor I created](https://github.com/watasuke102/cojt-compositor)
- [Slides](/slides#cojt-linux-window-manager-with-hardware-rendering)
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 2, day: 1},
        },
        category: 'Talk',
        title: 'UNTIL. LT #0x09',
        subtitle: 'LT "自宅サーバーでぜんぶやる"',
        body: ja
          ? `
筑波大学の情報系技術者コミュニティが開催するイベント 「UNTIL. LT #0x09」 にて、「自宅サーバーでぜんぶやる」というタイトルで発表を行いました。

[スライド](/slides#do-everything-on-home-server)
`
          : `
I talked what I do with my home server in the event "UNTIL. LT #0x09", held by the information technology community of University of Tsukuba.

[Slides](/slides#do-everything-on-home-server)
`,
      },
      {
        period: {
          kind: 'period',
          begin: {month: 3, day: 3},
          end: {month: 3, day: 5},
        },
        category: 'Event',
        title: 'インタラクション 2026',
        subtitle: ja ? '学生スタッフ' : 'Student Staff',
        body: ja
          ? 'インタラクション 2026 に学生スタッフとして参加しました。'
          : 'I participated in Interaction 2026 as a student staff.',
      },
      {
        period: {
          kind: 'day',
          date: {month: 3, day: 21},
        },
        category: 'Talk',
        title: 'Kernel/VM探検隊＠つくば No3',
        subtitle:
          (ja ? '発表' : 'Presentation') +
          ' "FPGA でレンダリングを行うWayland コンポジタ"',
        body: ja
          ? `
技術系イベント「Kernel/VM探検隊＠つくば No3」にて、「FPGA でレンダリングを行うWayland コンポジタ」というタイトルで発表を行いました。

- [スライド](/slides#wayland-compositor-rendering-with-fpga)
- [発表の様子 (YouTube)](https://www.youtube.com/live/U6YqSfRKIRs?si=5hnqmJwmceV0qbIZ&t=620)
`
          : `
I talked about Wayland compositor that renders by FPGA at Kernel/VM @ Tsukuba No3.

- [Slides](/slides#wayland-compositor-rendering-with-fpga)
- [Presentation Video (YouTube)](https://www.youtube.com/live/U6YqSfRKIRs?si=5hnqmJwmceV0qbIZ&t=620)
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 3, day: 27},
        },
        category: 'Event',
        title: ja
          ? '筑波大学 情報メディア創成学類 オープンキャンパス'
          : 'University of Tsukuba (college of Media Arts, Science and Technology) Open Campus',
        subtitle: ja ? '在校生として参加' : 'Join as a student',
        body: ja
          ? `
筑波大学 情報メディア創成学類のオープンキャンパスに在校生として参加し、5分間の活動紹介および質疑応答を行いました。

[スライド](/slides#itf-opencampus-activity-introduction)
`
          : `
I participated in the open campus of University of Tsukuba (college of Media Arts, Science and Technology) as a student, and introduced about my activities for 5 minutes and answered questions.

[Slides](/slides#itf-opencampus-activity-introduction)
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 4, day: 19},
        },
        category: 'Talk',
        title: 'UNTIL. LT #0x0A',
        subtitle: (ja ? '発表' : 'Presentation') + ' "seL4 Walkthrough"',
        body: ja
          ? `
筑波大学の情報系技術者コミュニティが開催するイベント 「UNTIL. LT #0x0A」 にて、「seL4 Walkthrough」というタイトルで発表を行いました。

[スライド](/slides#sel4-walkthrough)
`
          : `
I talked what I do with my home server in the event "UNTIL. LT #0x0A", held by the information technology community of University of Tsukuba.

[Slides](/slides#sel4-walkthrough)
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 6, day: 27},
        },
        category: 'Talk',
        title: ja ? 'CHI 勉強会 2026' : 'CHI Study Seminar 2026',
        subtitle: '52. XR Selection',
        body: ja
          ? `
参加者同士で協力してCHI 2026の全論文を紹介する勉強会において、 "52. XR Selection" セクションを担当しました。

[スライド](/slides#chi-seminar-2026)
`
          : `
I was in charge of the "52. XR Selection" section at the study seminar where participants collaboratively introduce all the papers presented at CHI 2026.

[Slides](/slides#chi-seminar-2026)
`,
      },
      {
        // initial commit
        period: {kind: 'doing', begin: {month: 6, day: 28}},
        category: 'Work',
        title: 'yabe',
        subtitle: ja ? 'xR作業環境システム' : 'xR Spatial Workspace System',
        key: 'yabe',
      },
      {
        period: {
          kind: 'period',
          begin: {month: 7, day: 11},
          end: {month: 7, day: 12},
        },
        category: 'Event',
        title: '関数型まつり 2026',
        subtitle: ja ? '当日スタッフ' : 'Staff',
        body: ja
          ? '関数型まつり 2026 に当日スタッフとして参加しました。'
          : 'I participated in Functional Programming Festival 2026 as a staff.',
      },
      {
        period: {
          kind: 'day',
          date: {month: 7, day: 13},
        },
        category: 'Talk',
        title: ja
          ? '宇部高専 リサーチワークショップ (2026)'
          : 'NITUC Research Workshop (2026)',
        subtitle:
          (ja ? '発表' : 'Presentation') +
          ' "1年生から始める！進路探索と課外活動のすすめ"',
        body: ja
          ? `
宇部高専の1年生が受講する授業「リサーチワークショップ」において、「1年生から始める！進路探索と課外活動のすすめ」というタイトルで発表を行いました。進路の考え方、セキュリティ・キャンプおよび未踏ジュニア等の学生向け事業の布教、1年生のうちから意識しておくと良いことを説明しました。

[スライド](/slides#career-exploration-and-extracurricular-activities-from-first-year)
`
          : `
I talked titled "1年生から始める！進路探索と課外活動のすすめ" (Start from 1st grade: invitation of career exploration and students-targeted projects) at class "Research Workshop", which is for 1st grade students of NITUC. I introduced how to seek future careear, projects such as Security Camp and Mitou Junior, and things that are better to keep in mind at 1st grade.
          
[Slides](/slides#career-exploration-and-extracurricular-activities-from-first-year)
          `,
      },
      {
        period: {
          kind: 'day',
          date: {month: 7, day: 25},
        },
        category: 'Talk',
        title: 're:master-LT #1',
        subtitle: (ja ? '発表' : 'Presentation') + ' "情報デザインⅡの話2"',
        body: ja
          ? `
筑波大学の学生によるLTイベント「re:master-LT #1」にて、「情報デザインⅡの話2」というタイトルで発表を行いました。

[スライド](/slides#about-information-design-two-part-two)
`
          : `
I talked titled "情報デザインⅡの話2" (Talk about Information Design II 2) at the LT event "re:master-LT #1" by students in University of Tsukuba.
          
[Slides](/slides#about-information-design-two-part-two)
          `,
      },
      {
        period: {
          kind: 'day',
          date: {month: 10, day: 3},
        },
        category: 'Event',
        title: ja
          ? 'セキュリティ・キャンプ 2026 ミニ（鹿児島開催）'
          : 'Security Camp 2026 Mini@Kagoshima',
        subtitle: ja
          ? '講義「WebAssembly入門」'
          : 'Lecture "Introduction to WebAssembly"',
        body: ja
          ? `
「WebAssembly入門」と題して講義を行いました。WebAssemblyのテキスト形式を書いて、仕様書を読んで、Wasmで画像を加工する、といった一連の流れを体験できる講義を設計しました。

- [講義資料](https://github.com/watasuke102/seccamp26mini-kagosima-wasm)
- [スライド](/slides#introduction-to-webassembly)
`
          : `
I gave a lecture named "Introduction to WebAssembly". I designed it so that participants could go through the process of writing WebAssembly text format, reading the specification, and processing images with Wasm.

- [Lecture material](https://github.com/watasuke102/seccamp26mini-kagosima-wasm)
- [Slides](/slides#introduction-to-webassembly)
`,
      },
      {
        period: {
          kind: 'day',
          date: {month: 11, day: 29},
        },
        category: 'Talk',
        title: ja
          ? 'U-22 プログラミング・コンテスト 2026 最終審査会'
          : 'U-22 Programming Contest 2026 Final Review',
        subtitle:
          (ja ? '発表' : 'Presentation') +
          ' "yabe: An Integrated xR Working Environment"',
        body: ja
          ? `
xR作業環境システム "yabe" について発表を行いました。本システムは**経済産業大臣賞（アイデア）** を受賞しました。

- [スライド](/slides#u22-2026-yabe)
- [発表の様子 (YouTube)](https://www.youtube.com/live/p8jowGeMM4c?si=huOoOEji5rpop2l4&t=8575)
- [公式の結果ページ](https://u22procon.com/result/)
`
          : `
I talked about xR Spatial Workspace System "yabe". This system received **Minister of Economy, Trade and Industry Award (Idea)**.
          
- [Slides](/slides#u22-2026-yabe)
- [Presentation Video (YouTube)](https://www.youtube.com/live/p8jowGeMM4c?si=huOoOEji5rpop2l4&t=8575)
- [Official Result Page](https://u22procon.com/result/)
          `,
      },
      {
        period: {
          kind: 'day',
          date: {month: 12, day: 20},
        },
        category: 'Talk',
        title: ja ? 'UIST 勉強会 2026' : 'UIST Study Seminar 2026',
        subtitle: '発表',
        body: ja
          ? `
参加者同士で協力してUIST 2026の全論文を紹介する勉強会において、論文2本を紹介しました。

[スライド](/slides#uist-seminar-2026)
`
          : `
I talked about two papers in UIST 2026 at the study seminar where participants collaboratively introduce all the papers presented at UIST 2026.

[Slides](/slides#uist-seminar-2026)
`,
      },
    ],
  };
}
