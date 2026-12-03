/* Objective-C · 语言档案（已校准）
   依据：Brad Cox 与 Tom Love 的 Objective-C 史料、NeXT/OpenStep 时间线、Apple 开发者文档
   关键事实：1984 年在 C 上加入 Smalltalk 式消息；1988 年著作《Object-Oriented Programming》出版；
   1996 年 NeXT 采用；2007 年 iPhone 引爆移动开发；2014 年 Swift 出现后逐步让位。*/
LANG_REGISTRY.push({
  id: "objective-c",
  name: "Objective-C",
  zhName: "Objective-C 语言",
  born: 1984,
  creator: "Brad Cox / Tom Love",
  color: "#3b6ea8",
  paradigm: "面向对象 / 动态消息 / C 超集",
  tagline: "在 C 语言上嫁接 Smalltalk 式消息机制，曾撑起整个 iOS 开发黄金时代，如今仍守护着庞大的存量世界。",
  flagship: false,

  rings: [
    {
      year: 1984,
      version: "Objective-C",
      title: "消息机制诞生",
      desc: "Brad Cox 与 Tom Love 在 C 语言基础上加入 Smalltalk 风格的面向对象消息机制，创造了 Objective-C，兼顾 C 的高效与对象的灵活。"
    },
    {
      year: 1988,
      version: "《Object-Oriented Programming》",
      title: "第一本系统著作",
      desc: "Cox 与 Love 合著的《Object-Oriented Programming: An Evolutionary Approach》出版，系统阐述这门语言的思想，让更多人认识它。"
    },
    {
      year: 1996,
      version: "NeXT / OpenStep",
      title: "进入工业视野",
      desc: "NeXT 公司采用 Objective-C 作为主要开发语言，并以 OpenStep 框架构建了成熟的面向对象开发环境，为后来的 Mac OS X 埋下伏笔。"
    },
    {
      year: 2001,
      version: "Mac OS X / Cocoa",
      title: "成为苹果主力",
      desc: "苹果收购 NeXT 后推出 Mac OS X，Objective-C 与 Cocoa 框架成为 macOS 应用开发的主力组合，语法与运行时生态逐步成熟。"
    },
    {
      year: 2007,
      version: "iPhone SDK",
      title: "引爆移动开发",
      desc: "iPhone 发布并开放 SDK，Objective-C 成为 iOS 应用开发的唯一主流语言，App Store 的爆发让它迎来最辉煌的时代。"
    },
    {
      year: 2014,
      version: "Swift",
      title: "新语言登场",
      desc: "苹果发布 Swift，以更现代、更安全的语法逐步取代 Objective-C。新项目开始转向 Swift，老语言进入以维护为主的阶段。"
    },
    {
      year: 2024,
      version: "存量与共存",
      title: "仍未退场",
      desc: "大量现存 iOS 与 macOS 项目仍由 Objective-C 编写，它与 Swift 可以混编共存。读懂它依然是维护 legacy 代码的重要能力。"
    }
  ],

  influencedBy: ["c", "smalltalk", "cpp"],
  influences: ["swift"],

  tutorials: [
    {
      id: "objective-c-zero",
      title: "Objective-C 零基础完整教程",
      desc: "从第一行 NSLog 到消息语法、Foundation 集合、类与属性、协议与 Block，循序渐进掌握这门撑起早期 iOS 生态的语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Objective-C",
          body: [
            "Objective-C 诞生于 1984 年，由 Brad Cox 与 Tom Love 在 C 语言基础上加入 Smalltalk 式的面向对象消息机制而成。它把 C 的高效与对象的灵活结合起来，是一种既贴近底层又支持动态特性的语言。",
            "它的语法用方括号发送消息，例如向对象发出一条指令，这让它看起来与 C++ 或 Java 截然不同。对象之间的交互被表达为消息传递，运行时才决定调用哪个方法，这种动态性带来了极大的灵活性。",
            "2007 年 iPhone 发布后，Objective-C 随着 iOS 开发迅速走红，成为 App Store 早期最重要的语言。2014 年 Swift 出现后它逐步让位，但大量存量代码与维护工作仍离不开它。"
          ],
          keyPoints: [
            "1984 年由 Brad Cox 与 Tom Love 在 C 上加入 Smalltalk 消息机制创造。",
            "语法核心是方括号消息传递，运行时才决定调用的方法。",
            "2007 年随 iPhone 引爆移动开发，是早期 iOS 的主力语言。",
            "2014 年 Swift 出现后逐步让位，但存量项目仍需维护。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Objective-C 最常见的方式是使用 macOS 上的 Xcode，它自带 Clang 编译器与 Cocoa 框架。在 Linux 上也能通过 GNUstep 或 clang 加 Foundation 练习，只是生态不如苹果平台完整。",
            "源文件以 .m 为扩展名，头文件用 .h。用 #import 引入 Foundation 框架，它比 include 更智能，能防止重复引入。main 函数通常放在 @autoreleasepool 中，以管理对象的自动释放池。",
            "NSLog 是最常用的输出函数，它会自动附带时间戳并换行。可以用命令行 clang 加 -framework Foundation 编译，也可以直接在 Xcode 里点运行按钮。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSLog(@"Hello, LangRings!");
    }
    return 0;
}`,
          codeCaption: "第一个 Objective-C 程序",
          keyPoints: [
            "源文件用 .m 扩展名，#import 可防止头文件重复引入。",
            "main 函数放在 @autoreleasepool 中管理自动释放池。",
            "NSLog 输出时自动换行并附带时间等信息。",
            "编译需要链接 Foundation 框架。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Objective-C 是 C 的超集，因此 C 的基本类型都能直接使用：int、float、double、char 等。此外它还有 BOOL 类型，取值 YES 与 NO，以及 NSInteger 这类与平台位数无关的整数类型。",
            "它额外提供 id 类型，可以指向任何对象。对象一律用指针表示，例如 NSString 后面跟一个星号。常见对象类型包括 NSString、NSNumber、NSArray 与 NSDictionary，它们都来自 Foundation 框架。",
            "用 @ 符号可以创建字面量：@42 是 NSNumber，@ 后跟双引号是字符串，@[...] 是数组，@{...} 是字典。这些字面量让代码比传统构造函数简洁得多。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        int age = 28;
        double pi = 3.14159;
        BOOL isStudent = YES;
        NSString *name = @"小明";
        NSNumber *num = @42;

        NSLog(@"%d %.5f %@ %@", age, pi, name, num);
        NSLog(@"BOOL: %@", isStudent ? @"YES" : @"NO");
    }
    return 0;
}`,
          codeCaption: "基本类型、对象指针与字面量",
          keyPoints: [
            "Objective-C 是 C 的超集，C 的基本类型都能直接使用。",
            "BOOL 取值为 YES 与 NO，对象通常用指针表示。",
            "id 可指向任何对象，是动态类型的体现。",
            "@42、@[...]、@{...} 是创建对象的字面量语法。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Objective-C 的算术运算符与 C 完全一致：加减乘除、取模、自增自减。两个整数相除会得到整数结果，想要小数需要把其中一个操作数转换成浮点类型。位运算与复合赋值也都能直接使用。",
            "比较运算符返回 BOOL，逻辑运算用 &&、|| 与感叹号。还有三元运算符，可以按条件在两个表达式之间选择，常用来在 NSLog 中根据判断输出不同文本。",
            "Objective-C 没有运算符重载，但 Foundation 类提供大量语义化方法。注意对象比较要用 isEqual: 系列方法，而 == 比较的只是指针地址，这是初学者最容易踩的坑。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        int a = 7, b = 3;
        NSLog(@"加: %d", a + b);
        NSLog(@"整数除: %d", a / b);
        NSLog(@"浮点除: %.2f", (float)a / b);
        NSLog(@"取模: %d", a % b);
        BOOL ok = (a > b) && (b != 0);
        NSLog(@"逻辑结果: %@", ok ? @"成立" : @"不成立");
    }
    return 0;
}`,
          codeCaption: "算术、比较与逻辑运算",
          keyPoints: [
            "整数相除得到整数，想要小数需转换为浮点类型。",
            "逻辑运算符是 &&、|| 与感叹号，返回 BOOL。",
            "三元运算符可按条件在两个值之间选择。",
            "对象内容比较用 isEqual:，== 只比较指针地址。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "NSLog 支持格式化字符串：百分号 d 输出整数，百分号 f 输出浮点数，百分号 @ 输出对象，百分号 c 输出字符。它自动换行并附带时间信息，调试时非常方便。",
            "如果需要读取输入，可以回到 C 标准库的 scanf 或 fgets，再把得到的字符数组用 stringWithUTF8String 转成 NSString，就能在 Objective-C 代码里继续处理。",
            "printf 也能用，但 NSLog 更符合 Cocoa 习惯。字符串拼接可以用 stringByAppendingString，或者用 stringWithFormat 把格式化与拼接合二为一，后者是日常最常用的写法。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSString *name = @"LangRings";
        int year = 1984;
        NSLog(@"格式化：%@ 诞生于 %d 年", name, year);

        NSString *line = [NSString stringWithFormat:@"%@-%d", name, year];
        NSLog(@"拼接结果：%@", line);
        NSLog(@"长度：%lu", (unsigned long)[line length]);
    }
    return 0;
}`,
          codeCaption: "NSLog 格式化与字符串拼接",
          keyPoints: [
            "NSLog 的百分号 @ 用于输出 Objective-C 对象。",
            "NSLog 自动换行并附带时间戳，适合调试。",
            "stringWithFormat 把格式化与拼接合二为一。",
            "读取输入可借助 C 标准库再转成 NSString。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "if 语句的写法与 C 相同：条件为真时执行对应分支，else 处理其余情况。Objective-C 中向 nil 发送消息会安全地返回零值而不会崩溃，这让很多判空逻辑变得简单。",
            "switch 语句适合离散值的多分支判断，每个 case 后需要 break，否则会贯穿到下一个分支。用 switch 处理枚举类型时，代码意图比长串 if 更清晰。",
            "处理字符串条件时通常用 if 加 isEqualToString:，因为 switch 并不支持对象内容的直接匹配。先判断对象是否为 nil，再调用方法，能避免很多隐蔽的错误。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        int score = 85;
        if (score >= 90) {
            NSLog(@"优秀");
        } else if (score >= 60) {
            NSLog(@"及格");
        } else {
            NSLog(@"不及格");
        }

        NSString *lang = @"Objective-C";
        if ([lang isEqualToString:@"Swift"]) {
            NSLog(@"这是 Swift");
        } else {
            NSLog(@"这是 %@", lang);
        }

        switch (score / 10) {
            case 10:
            case 9:  NSLog(@"A"); break;
            case 8:  NSLog(@"B"); break;
            default: NSLog(@"其他");
        }
    }
    return 0;
}`,
          codeCaption: "if、字符串比较与 switch",
          keyPoints: [
            "if / else if / else 语法与 C 一致。",
            "向 nil 发送消息安全返回零值，不会崩溃。",
            "字符串内容比较使用 isEqualToString:。",
            "switch 的 case 需要 break，否则会贯穿执行。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "Objective-C 支持 C 风格的 for、while 与 do while 循环。for 循环常用于已知次数的遍历，while 适合条件驱动的场景，do while 则保证循环体至少执行一次。",
            "快速枚举写作 for (id obj in collection)，是遍历 NSArray 与 NSDictionary 的推荐写法。遍历过程中不能修改集合本身，否则会触发异常。",
            "break 跳出整个循环，continue 进入下一轮。遍历字典时快速枚举得到的是键，再通过键取值；也可以用 enumerateKeysAndObjectsUsingBlock 配合块同时拿到键和值。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        for (int i = 1; i <= 5; i++) {
            NSLog(@"第 %d 次", i);
        }

        NSArray *items = @[@"C", @"Smalltalk", @"Objective-C"];
        for (NSString *item in items) {
            NSLog(@"语言：%@", item);
        }

        int sum = 0, i = 1;
        while (i <= 10) {
            sum += i;
            i++;
        }
        NSLog(@"1 到 10 的和 = %d", sum);
    }
    return 0;
}`,
          codeCaption: "for、快速枚举与 while",
          keyPoints: [
            "for 与 while 的语法沿用 C 语言。",
            "快速枚举 for-in 是遍历集合的推荐写法。",
            "遍历过程中不要修改集合，否则会抛异常。",
            "break 跳出循环，continue 进入下一轮。"
          ]
        },
        {
          title: "第 8 章 · 字符串 NSString",
          body: [
            "NSString 是不可变字符串，一旦创建就不能修改；NSMutableString 是可变版本。NSString 支持 UTF-8 等多种编码，处理中文没有任何问题。",
            "常用方法包括 length 取长度、uppercaseString 转大写、substringFromIndex 截取子串、stringByReplacingOccurrencesOfString 做替换，以及 hasPrefix 判断前缀。",
            "比较内容一定要用 isEqualToString:，不要用 ==，后者只比较两个对象在内存中的地址是否相同。stringWithFormat 则可以像 NSLog 一样把多个值拼成字符串。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSString *s = @"Hello, LangRings";
        NSLog(@"长度：%lu", (unsigned long)[s length]);
        NSLog(@"大写：%@", [s uppercaseString]);
        NSLog(@"前缀匹配：%@", [s hasPrefix:@"Hello"] ? @"YES" : @"NO");
        NSLog(@"截取：%@", [s substringFromIndex:7]);

        NSString *r = [s stringByReplacingOccurrencesOfString:@"LangRings"
                                                   withString:@"Objective-C"];
        NSLog(@"替换后：%@", r);

        NSMutableString *m = [NSMutableString stringWithString:@"Hello"];
        [m appendString:@" World"];
        NSLog(@"可变字符串：%@", m);
    }
    return 0;
}`,
          codeCaption: "NSString 与 NSMutableString 常用方法",
          keyPoints: [
            "NSString 不可变，NSMutableString 可变。",
            "length、uppercaseString、substringFromIndex 是常用方法。",
            "stringByReplacingOccurrencesOfString 用于替换子串。",
            "比较内容用 isEqualToString:，不要用 ==。"
          ]
        },
        {
          title: "第 9 章 · 数组与字典",
          body: [
            "NSArray 是有序对象集合，只能存放对象，基本类型需要先装箱成 NSNumber。可以用 arrayWithObjects 或 @[...] 字面量创建，用 objectAtIndex: 或方括号下标取值。",
            "NSDictionary 是键值对集合，键通常是字符串，值可以是任何对象。用 @{...} 创建，通过方括号加键名或 objectForKey: 取值。作为键的对象需要遵守 NSCopying 协议。",
            "NSMutableArray 与 NSMutableDictionary 是可变版本，支持 addObject: 与 setObject:forKey: 修改内容。遍历时可用 for-in 快速枚举，也可用 enumerate 系列方法配合块。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSArray *arr = @[@"C", @"Smalltalk", @"Objective-C"];
        NSLog(@"首项：%@，总数：%lu", arr[0], (unsigned long)[arr count]);

        NSDictionary *dict = @{@"name": @"Objective-C", @"year": @1984};
        NSLog(@"名称：%@，年份：%@", dict[@"name"], dict[@"year"]);

        NSMutableArray *mutable = [NSMutableArray arrayWithArray:arr];
        [mutable addObject:@"Swift"];
        for (NSString *item in mutable) {
            NSLog(@"遍历：%@", item);
        }

        NSMutableDictionary *md = [NSMutableDictionary dictionary];
        [md setObject:@"Rich Hickey" forKey:@"creator"];
        NSLog(@"创建者：%@", md[@"creator"]);
    }
    return 0;
}`,
          codeCaption: "NSArray 与 NSDictionary 的使用",
          keyPoints: [
            "NSArray 与 NSDictionary 只能存放对象，基本类型需装箱。",
            "@[...] 与 @{...} 是创建集合的字面量。",
            "可变集合支持 addObject: 与 setObject:forKey:。",
            "字典的键需遵守 NSCopying 协议。"
          ]
        },
        {
          title: "第 10 章 · 函数与方法",
          body: [
            "Objective-C 既支持 C 风格的函数，也支持面向对象的方法。函数用 C 语法定义，方法则写在 @implementation 中，通过消息语法调用。",
            "方法声明以减号或加号开头：减号表示实例方法，加号表示类方法。返回值类型写在括号内，后面依次是方法名、参数类型与参数名，参数之间用冒号分隔。",
            "方法可以带多个参数，每个参数都有标签，例如 initWithName:age:。这种命名方式让调用处读起来像一句自然的话，是 Objective-C 语法最鲜明的特征。"
          ],
          code: `#import <Foundation/Foundation.h>

int add(int a, int b) {
    return a + b;
}

@interface Calculator : NSObject
- (int)multiplyA:(int)a byB:(int)b;
+ (NSString *)language;
@end

@implementation Calculator
- (int)multiplyA:(int)a byB:(int)b {
    return a * b;
}
+ (NSString *)language {
    return @"Objective-C";
}
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSLog(@"函数相加：%d", add(3, 4));
        Calculator *c = [[Calculator alloc] init];
        NSLog(@"方法相乘：%d", [c multiplyA:6 byB:7]);
        NSLog(@"类方法：%@", [Calculator language]);
    }
    return 0;
}`,
          codeCaption: "C 函数、实例方法与类方法",
          keyPoints: [
            "C 函数沿用传统语法，方法写在 @implementation 中。",
            "减号声明实例方法，加号声明类方法。",
            "多参数方法的每个参数都有标签，调用时读起来像句子。",
            "实例方法用对象调用，类方法用类名调用。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "类分为 @interface 与 @implementation 两部分：前者声明接口与实例变量，后者实现具体方法。所有类最终都继承自 NSObject，它提供内存管理与运行时能力。",
            "创建对象分两步：alloc 分配内存，init 完成初始化，合起来写作 alloc 后接 init。自定义初始化方法通常以 init 开头，并在失败时返回 nil。",
            "self 表示当前对象，super 表示父类，在初始化方法里常见先调用 [super init]。Objective-C 的方法在运行时动态派发，这正是它灵活性的来源。"
          ],
          code: `#import <Foundation/Foundation.h>

@interface Person : NSObject {
    NSString *_name;
    NSInteger _age;
}
- (instancetype)initWithName:(NSString *)name age:(NSInteger)age;
- (void)introduce;
@end

@implementation Person
- (instancetype)initWithName:(NSString *)name age:(NSInteger)age {
    self = [super init];
    if (self) {
        _name = name;
        _age = age;
    }
    return self;
}
- (void)introduce {
    NSLog(@"我叫%@，今年%ld岁", _name, (long)_age);
}
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        Person *p = [[Person alloc] initWithName:@"小红" age:20];
        [p introduce];
    }
    return 0;
}`,
          codeCaption: "类的声明、实现与对象创建",
          keyPoints: [
            "@interface 声明接口，@implementation 实现方法。",
            "所有类都继承自 NSObject。",
            "创建对象用 alloc 加 init，自定义初始化方法以 init 开头。",
            "self 指当前对象，super 指父类。"
          ]
        },
        {
          title: "第 12 章 · 属性与点语法",
          body: [
            "属性用 @property 声明，编译器会自动生成 getter 与 setter。属性带有若干特性：nonatomic 或 atomic 决定线程安全，copy、strong、weak 决定内存语义。",
            "点语法是访问属性的语法糖，对象加点号取属性等价于调用 getter，赋值等价于调用 setter。它是编译器提供的便利写法，本质仍是消息发送。",
            "strong 表示强引用，只要还有一个强引用对象就不会被释放；weak 表示弱引用，对象释放后会自动置为 nil，常用来避免循环引用。copy 则常用于字符串与 Block。"
          ],
          code: `#import <Foundation/Foundation.h>

@interface Person : NSObject
@property (nonatomic, copy) NSString *name;
@property (nonatomic, assign) NSInteger age;
@end

@implementation Person
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        Person *p = [[Person alloc] init];
        p.name = @"小明";
        p.age = 21;

        NSLog(@"%@ 今年 %ld 岁", p.name, (long)p.age);
        NSLog(@"等价于消息：%@", [p name]);
    }
    return 0;
}`,
          codeCaption: "属性声明与点语法",
          keyPoints: [
            "@property 让编译器自动生成访问器方法。",
            "nonatomic 提升性能，atomic 保证线程安全。",
            "点语法本质上是调用 getter 与 setter 的语法糖。",
            "strong 是强引用，weak 是弱引用，可避免循环引用。"
          ]
        },
        {
          title: "第 13 章 · 协议与分类",
          body: [
            "协议用 @protocol 定义，声明一组方法，类遵守协议后需要实现这些方法。协议类似 Java 的接口，常用于委托模式，把事件回调交给代理对象处理。",
            "分类用 @interface 类名加括号定义，可以在不继承、不修改原始类的前提下为它添加方法。分类是 Objective-C 非常有特色的扩展机制。",
            "id 后跟尖括号加协议名，表示任何遵守该协议的对象。委托属性通常声明为 weak，以避免委托双方互相强引用形成循环引用，这是 Cocoa 开发中的常见约定。"
          ],
          code: `#import <Foundation/Foundation.h>

@protocol Greeting <NSObject>
- (NSString *)greet;
@end

@interface Person : NSObject <Greeting>
@property (nonatomic, copy) NSString *name;
@end

@implementation Person
- (NSString *)greet {
    return [NSString stringWithFormat:@"你好，我是%@", self.name];
}
@end

@interface NSString (LangRings)
- (NSString *)lr_shout;
@end

@implementation NSString (LangRings)
- (NSString *)lr_shout {
    return [[self uppercaseString] stringByAppendingString:@"!"];
}
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        id<Greeting> p = [[Person alloc] init];
        [(Person *)p setName:@"小明"];
        NSLog(@"%@", [p greet]);
        NSLog(@"%@", [@"hello" lr_shout]);
    }
    return 0;
}`,
          codeCaption: "协议、遵守协议与分类扩展",
          keyPoints: [
            "@protocol 声明方法契约，类似其他语言的接口。",
            "类在 @interface 后加尖括号表示遵守协议。",
            "分类可在不修改原始类的情况下添加方法。",
            "委托属性用 weak 修饰以避免循环引用。"
          ]
        },
        {
          title: "第 14 章 · 内存管理与 Block",
          body: [
            "ARC 即自动引用计数，由编译器在合适位置插入 retain 与 release，开发者不必手动管理内存。开启 ARC 后，strong、weak 等所有权修饰符决定了对象的生命周期。",
            "Block 是一段可以捕获上下文变量的代码，用脱字符定义，能够作为参数传递。Block 默认捕获的是变量的值副本，如果想修改外部变量，需要加 __block 修饰符。",
            "使用 Block 时要注意循环引用：如果对象持有一个 Block，而 Block 又捕获了该对象，双方就会互相强引用。通常用 __weak 声明弱引用来打破这种循环。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        __block int counter = 0;
        void (^countBlock)(void) = ^{
            counter++;
            NSLog(@"计数：%d", counter);
        };
        countBlock();
        countBlock();

        int factor = 3;
        int (^multiply)(int) = ^(int x) {
            return x * factor;
        };
        NSLog(@"结果：%d", multiply(7));

        NSArray *arr = @[@1, @2, @3];
        [arr enumerateObjectsUsingBlock:^(id obj, NSUInteger idx, BOOL *stop) {
            NSLog(@"下标 %lu 是 %@", (unsigned long)idx, obj);
        }];
    }
    return 0;
}`,
          codeCaption: "Block、__block 与集合遍历",
          keyPoints: [
            "ARC 由编译器自动插入引用计数管理代码。",
            "Block 可捕获上下文变量，用脱字符定义。",
            "修改捕获的外部变量需要 __block 修饰。",
            "Block 捕获对象时要用 __weak 避免循环引用。"
          ]
        },
        {
          title: "第 15 章 · Foundation 与学习路线",
          body: [
            "Foundation 提供字符串、集合、日期与文件路径等基础能力；Cocoa 与 Cocoa Touch 则提供界面与系统服务。理解框架的层次划分，比死记具体 API 更重要。",
            "Xcode 的 Interface Builder 可以可视化搭建界面，Auto Layout 负责适配不同屏幕。Swift 是现代替代方案，新项目优先考虑它，但读懂 Objective-C 仍是维护存量代码的关键能力。",
            "学习路线建议：先掌握 C 基础与消息语法，再熟悉 Foundation 常用类，然后理解属性、协议与 Block，最后动手写一个完整的小应用，在实践中体会运行时与内存管理。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSDate *now = [NSDate date];
        NSDateFormatter *fmt = [[NSDateFormatter alloc] init];
        fmt.dateFormat = @"yyyy-MM-dd HH:mm:ss";
        NSLog(@"现在：%@", [fmt stringFromDate:now]);

        NSArray *nums = @[@3, @1, @2];
        NSArray *sorted = [nums sortedArrayUsingSelector:@selector(compare:)];
        NSLog(@"排序后：%@", sorted);

        NSString *path = @"/tmp/langrings.txt";
        NSLog(@"文件名：%@", [path lastPathComponent]);
    }
    return 0;
}`,
          codeCaption: "Foundation 的日期、排序与路径处理",
          keyPoints: [
            "Foundation 提供基础数据类型与系统服务。",
            "Cocoa 与 Cocoa Touch 构建在 Foundation 之上。",
            "新项目推荐 Swift，Objective-C 主要用于维护存量代码。",
            "学习路线：C 基础 → 消息语法 → Foundation → 属性协议 Block → 实战。"
          ]
        }
      ]
    }
  ]
});
