export type StageId = "tim-hieu" | "moi-yeu" | "on-dinh" | "gan-ket" | "han-gan";

export type TopicId =
    "cam-xuc-ban-than"
  | "cam-xuc-doi-phuong"
  | "moi-quan-he-hien-tai"
  | "nguoi-cu-nguoi-moi"
  | "lich-su-hai-nguoi"
  | "tuong-lai-cam-ket"
  | "gia-dinh-hai-ben"
  | "cong-viec-muc-tieu"
  | "so-thich-doi-song"
  | "du-lich-trai-nghiem"
  | "than-mat-chuyen-ay"
  | "kho-khan-han-gan"
  | "qua-tang-tinh-yeu"
  | "cuoi-xin-hon-nhan"
  | "so-thich-hai-nguoi";

export type Depth = 1 | 2 | 3 | 4;

export type Question = {
  id: string;
  kind: "truth";
  topic: TopicId;
  depth: Depth;
  stages: StageId[];
  prompt: string;
  goal: string;
  followUps: [string, string];
  sensitive: boolean;
  custom?: boolean;
};

export type Dare = {
  id: string;
  kind: "dare";
  topic: TopicId;
  depth: Depth;
  stages: StageId[];
  prompt: string;
  points: 2 | 3 | 4 | 5;
  consentRequired: boolean;
  sensitive: boolean;
};

export type Penalty = {
  id: string;
  prompt: string;
};

export const stages: { id: StageId; name: string; note: string; icon: string }[] = [
  { id: "tim-hieu", name: "Đang tìm hiểu", note: "Mở lòng vừa đủ để biết điều gì quan trọng với nhau", icon: "🌱" },
  { id: "moi-yeu", name: "Mới yêu", note: "Hiểu cách mỗi người muốn được quan tâm và yêu thương", icon: "💗" },
  { id: "on-dinh", name: "Đang ổn định", note: "Nói về đời sống thật và những điểm chưa giống nhau", icon: "🏡" },
  { id: "gan-ket", name: "Gắn kết lâu dài", note: "Bàn rõ chuyện cam kết và tương lai của hai người", icon: "🫶" },
  { id: "han-gan", name: "Đang hàn gắn", note: "Đi chậm, nhận phần sai và cùng sửa điều đã làm nhau đau", icon: "🩹" },
];

export const topics: { id: TopicId; name: string; short: string; description: string; icon: string; color: string }[] = [
  { id: "cam-xuc-ban-than", name: "Cảm xúc của bản thân", short: "Bản thân", description: "Nói thật điều mình đang cảm thấy, đang cần và còn ngại mở lời", icon: "🫀", color: "#df6b7b" },
  { id: "cam-xuc-doi-phuong", name: "Hiểu cảm xúc đối phương", short: "Đối phương", description: "Nghe để hiểu người ấy đang vui, buồn, lo hay cần được đối xử thế nào", icon: "👂", color: "#9b6fd0" },
  { id: "moi-quan-he-hien-tai", name: "Mối quan hệ hiện tại", short: "Hiện tại", description: "Nhìn thẳng vào điều đang tốt, điều đang xa cách và điều cần thay đổi", icon: "🪞", color: "#d66d9b" },
  { id: "nguoi-cu-nguoi-moi", name: "Người cũ và người hiện tại", short: "Người cũ", description: "Nói rõ chuyện cũ còn ảnh hưởng gì và đâu là giới hạn cần tôn trọng", icon: "🍂", color: "#aa725d" },
  { id: "lich-su-hai-nguoi", name: "Lịch sử của hai người", short: "Chuyện mình", description: "Nhớ lại những lần vui, buồn, tổn thương, tha thứ và chọn ở lại", icon: "📖", color: "#7187bf" },
  { id: "tuong-lai-cam-ket", name: "Tương lai và cam kết", short: "Tương lai", description: "Nói rõ nơi sống, con cái, trách nhiệm và những quyết định lớn", icon: "🌤️", color: "#4d9c93" },
  { id: "gia-dinh-hai-ben", name: "Gia đình hai bên", short: "Gia đình", description: "Hiểu mong đợi, trách nhiệm và giới hạn với gia đình của mỗi người", icon: "🏠", color: "#da8754" },
  { id: "cong-viec-muc-tieu", name: "Công việc và mục tiêu chung", short: "Công việc", description: "Chia sẻ chuyện sự nghiệp, tiền bạc, ước mơ và cách hỗ trợ nhau", icon: "🧭", color: "#6d9170" },
  { id: "so-thich-doi-song", name: "Sở thích và đời sống", short: "Đời sống", description: "Nói về thói quen, thời gian riêng và cách sống cùng nhau mỗi ngày", icon: "🎧", color: "#8c73c6" },
  { id: "du-lich-trai-nghiem", name: "Du lịch và trải nghiệm", short: "Du lịch", description: "Hiểu cách đi chơi, chi tiêu, lên kế hoạch và phối hợp khi có thay đổi", icon: "🧳", color: "#4b91b3" },
  { id: "than-mat-chuyen-ay", name: "Thân mật và chuyện ấy", short: "Thân mật", description: "Nói rõ mong muốn, giới hạn, sự đồng thuận và cảm giác an toàn", icon: "🌙", color: "#bd5f88" },
  { id: "kho-khan-han-gan", name: "Khó khăn và hàn gắn", short: "Hàn gắn", description: "Nhìn lại mâu thuẫn, lời xin lỗi và thay đổi cần làm để tin nhau hơn", icon: "🪡", color: "#b85e62" },
  { id: "qua-tang-tinh-yeu", name: "Quà tặng trong tình yêu", short: "Quà tặng", description: "Hiểu món quà nào có ý nghĩa và cách góp ý mà không làm nhau buồn", icon: "🎁", color: "#d07b72" },
  { id: "cuoi-xin-hon-nhan", name: "Cưới xin và hôn nhân", short: "Cưới xin", description: "Nói rõ chuyện cưới, ngân sách, gia đình và cuộc sống sau hôn nhân", icon: "💍", color: "#b58a4d" },
  { id: "so-thich-hai-nguoi", name: "Sở thích của hai người", short: "Sở thích", description: "Biết rõ gu ăn uống, nghỉ ngơi, không gian và những điều mỗi người không thích", icon: "🎨", color: "#5d8fb5" },
];

const allStages: StageId[] = ["tim-hieu", "moi-yeu", "on-dinh", "gan-ket", "han-gan"];
const established: StageId[] = ["moi-yeu", "on-dinh", "gan-ket", "han-gan"];
const committed: StageId[] = ["on-dinh", "gan-ket", "han-gan"];
const repair: StageId[] = ["han-gan", "on-dinh", "gan-ket"];

type QuestionSeed = [
  depth: Depth,
  prompt: string,
  goal: string,
  firstFollowUp: string,
  secondFollowUp: string,
  stages?: StageId[],
  sensitive?: boolean,
];

function questionGroup(topic: TopicId, seeds: QuestionSeed[], startIndex = 1): Question[] {
  return seeds.map(([depth, prompt, goal, first, second, availableStages = allStages, sensitive = false], index) => ({
    id: `${topic}-${String(index + startIndex).padStart(3, "0")}`,
    kind: "truth",
    topic,
    depth,
    stages: availableStages,
    prompt,
    goal,
    followUps: [first, second],
    sensitive,
  }));
}

export const defaultQuestions: Question[] = [
  ...questionGroup("cam-xuc-ban-than", [
    [1, "Mấy ngày nay, cảm xúc nào xuất hiện trong bạn nhiều nhất?", "Nói rõ cảm xúc hiện tại", "Cảm xúc đó thường rõ nhất vào lúc nào?", "Khi có cảm xúc đó, bạn muốn người ấy ở bên mình theo cách nào?"],
    [2, "Có điều gì bạn rất muốn người ấy làm cho mình nhưng vẫn chưa nói ra?", "Nói điều mình cần thay vì trách móc", "Bạn sợ điều gì sẽ xảy ra nếu nói thẳng?", "Bạn muốn mở lời thế nào để cả hai đều thấy thoải mái?"],
    [2, "Lúc buồn hoặc bực, bạn thường làm gì để người khác không nhận ra?", "Hiểu dấu hiệu khi mình không ổn", "Bạn muốn người ấy nhận ra dấu hiệu nào ở mình?", "Khi nhận ra, người ấy nên làm gì trước tiên?"],
    [3, "Dù vẫn ở cạnh nhau, có lúc nào bạn vẫn thấy cô đơn không?", "Nhìn thấy sự cô đơn trong quan hệ", "Lúc nào cảm giác đó rõ nhất?", "Một thay đổi nhỏ nào có thể giúp bạn bớt cô đơn?", established],
    [2, "Điều gì gần đây khiến bạn thấy mình được yêu đúng cách?", "Hiểu rõ điều đang nuôi dưỡng tình cảm", "Chi tiết nào trong việc đó chạm đến bạn?", "Bạn muốn điều đó được lặp lại như thế nào?", established],
    [3, "Có chuyện gì bạn đang cố tự chịu vì sợ làm phiền người ấy không?", "Cho phép bản thân được hỗ trợ", "Điều gì khiến bạn nghĩ mình phải tự chịu chuyện đó?", "Hôm nay, bạn muốn nhờ người ấy giúp một việc cụ thể nào?"],
    [3, "Có nỗi sợ nào khiến bạn phản ứng trái với điều mình thật sự muốn không?", "Không để nỗi sợ quyết định thay mình", "Nỗi sợ đó đến từ trải nghiệm nào?", "Nếu thấy an toàn hơn, bạn muốn phản ứng ra sao?"],
    [4, "Sự thật nào về cảm xúc hiện tại khiến bạn khó thừa nhận nhất?", "Cho phép mình nói ra điều khó nói", "Bạn sợ sự thật đó sẽ làm thay đổi điều gì?", "Bạn cần giới hạn nào để cảm thấy đủ an toàn và nói tiếp?", established, true],
    [2, "Khi được yêu thương, có phần nào trong bạn vẫn nghĩ điều đó không thật không?", "Hiểu rõ khó khăn khi đón nhận tình yêu", "Bạn thường nghi ngờ bằng suy nghĩ nào?", "Người ấy làm gì thì bạn dễ tin vào sự quan tâm hơn?"],
    [2, "Bạn đang cần thêm sự gần gũi hay thêm không gian riêng?", "Nói rõ nhu cầu khoảng cách", "Điều gì báo hiệu nhu cầu đó cho bạn?", "Hai bạn có thể thống nhất khoảng cách này ra sao?"],
    [3, "Có lúc nào cảm xúc của bạn bị cho là ‘làm quá’ không?", "Giúp bạn thấy cảm xúc của mình được tôn trọng", "Khi bị xem nhẹ, bạn thường thu mình hay phản ứng?", "Bạn muốn người ấy nói gì để mình cảm thấy được tôn trọng?"],
    [3, "Có khi nào bạn cố làm thật nhiều chỉ để thấy mình xứng đáng được yêu không?", "Biết mình vẫn có giá trị dù không luôn làm người khác vui", "Điều gì khiến bạn nghĩ mình phải chứng minh?", "Ở chuyện nào, bạn muốn được yêu mà không phải cố làm vừa lòng ai?"],
    [4, "Có giới hạn nào bạn đã để người ấy bước qua quá lâu?", "Hiểu rõ và nói lại ranh giới", "Vì sao bạn đã không dừng lại sớm hơn?", "Bạn muốn đặt lại giới hạn đó bằng lời nào?", established, true],
    [2, "Sau cuộc trò chuyện này, bạn muốn lòng mình nhẹ đi vì điều gì?", "Đặt ý định cảm xúc cho cuộc chơi", "Điều gì đang làm lòng bạn nặng nhất?", "Người ấy có thể giúp bằng việc lắng nghe hay hành động nào?"],
    [2, "Điều gì trong bạn đã thay đổi gần đây nhưng người ấy có thể vẫn chưa nhận ra?", "Cập nhật cách hai bạn nhìn nhau", "Thay đổi đó bắt đầu từ trải nghiệm nào?", "Bạn muốn người ấy đón nhận phiên bản hiện tại của bạn ra sao?", established],
    [2, "Trong bảy ngày tới, một việc nhỏ nào bạn muốn tự làm để tinh thần mình nhẹ hơn?", "Tự chăm sóc tinh thần của mình", "Điều gì thường khiến bạn trì hoãn việc chăm sóc đó?", "Người ấy nên nhắc, hỗ trợ hay chỉ tôn trọng khoảng riêng của bạn?"],
    [3, "Phẩm chất nào trong cách yêu của mình bạn muốn trưởng thành hơn trong ba tháng tới?", "Chọn một hướng phát triển cá nhân", "Phẩm chất ấy đang bị cản bởi thói quen hoặc nỗi sợ nào?", "Hành vi nhỏ nào sẽ chứng minh bạn đang thật sự thay đổi?", established],
    [2, "Bạn sẽ dựa vào dấu hiệu nào để biết mình đang sống thật với nhu cầu hơn trước?", "Tạo dấu hiệu để biết mình đang hiểu bản thân hơn", "Dấu hiệu đó có thể được nhìn thấy trong tình huống nào?", "Bao lâu bạn muốn tự kiểm tra lại một lần?"],
  ]),
  ...questionGroup("cam-xuc-doi-phuong", [
    [1, "Theo bạn, gần đây người ấy có cảm xúc nào dễ bị bỏ qua nhất?", "Tập quan sát trước khi kết luận", "Dấu hiệu nào khiến bạn nghĩ như vậy?", "Bạn có thể hỏi lại thế nào để không tự đoán thay người ấy?"],
    [2, "Lần gần nhất bạn nhận ra mình hiểu sai cảm xúc của người ấy là khi nào?", "Sửa một lần hiểu sai", "Bạn đã đoán điều gì mà chưa hỏi lại người ấy?", "Lần sau bạn muốn kiểm tra lại bằng câu hỏi gì?"],
    [2, "Khi người ấy buồn, bạn thường muốn an ủi hay giải quyết vấn đề?", "Hiểu kiểu phản hồi quen thuộc", "Cách đó có đúng với điều người ấy đang cần không?", "Bạn có thể hỏi thẳng người ấy đang cần gì bằng câu nào?"],
    [3, "Có nỗi lo nào của người ấy mà trước đây bạn từng nghĩ là không đáng ngại không?", "Thừa nhận trải nghiệm của người ấy", "Vì sao lúc đó bạn chưa hiểu chuyện ấy nghiêm trọng với người ấy đến mức nào?", "Bạn muốn phản hồi lại nỗi lo đó thế nào hôm nay?", established],
    [2, "Bạn nghĩ người ấy cảm thấy được trân trọng nhất khi nào?", "Hiểu rõ ngôn ngữ được trân trọng", "Bạn đã thấy họ thay đổi ra sao trong khoảnh khắc đó?", "Bạn có thể tạo lại cảm giác ấy bằng việc gì?"],
    [3, "Có điều gì người ấy đã nói nhiều lần nhưng bạn vẫn chưa thật sự nghe không?", "Nghe kỹ điều người ấy đã nhắc nhiều lần", "Bạn thường vội giải thích hoặc tự bảo vệ mình ở đoạn nào?", "Nếu chỉ nói lại điều mình vừa nghe, bạn sẽ nói gì?", established],
    [2, "Khi người ấy im lặng, bạn thường nghĩ sự im lặng đó có nghĩa là gì?", "Bớt đoán và hỏi lại cho rõ", "Cách nghĩ đó khiến bạn phản ứng thế nào?", "Bạn muốn hỏi lại điều gì để bớt đoán?"],
    [3, "Cảm xúc nào của người ấy khiến bạn khó ở bên cạnh nhất?", "Hiểu rõ giới hạn khi đồng hành", "Cảm xúc đó chạm vào điều gì trong bạn?", "Bạn cần làm gì để vừa ở lại vừa không quá tải?"],
    [3, "Có khi nào bạn muốn an ủi nhưng lại vô tình làm người ấy thấy cảm xúc của mình bị xem nhẹ không?", "Nhìn rõ an ủi với phủ nhận", "Bạn đã nói câu gì khiến họ cảm thấy không được hiểu?", "Bạn muốn thay câu đó bằng phản hồi nào?"],
    [2, "Bạn nhận ra người ấy cần không gian bằng những dấu hiệu nào?", "Tôn trọng lúc người ấy cần ở một mình", "Bạn thường cho không gian hay bám theo để hỏi?", "Hai bạn cần một tín hiệu chung nào cho lúc này?"],
    [4, "Bạn nghĩ người ấy đang sợ nói với bạn điều gì nhất?", "Mở đường cho sự thật khó mà không ép", "Hành vi nào của bạn có thể làm nỗi sợ đó lớn hơn?", "Bạn có thể tạo an toàn bằng cam kết cụ thể nào?", established, true],
    [2, "Lúc nào bạn thấy người ấy thoải mái và sống đúng với mình nhất?", "Hiểu rõ nơi người ấy được tự do", "Điều gì trong không gian đó làm họ thoải mái?", "Bạn muốn bảo vệ phần tự do ấy ra sao?"],
    [3, "Bạn có đang yêu phiên bản thật hay phiên bản bạn mong người ấy trở thành?", "Nhìn lại kỳ vọng thay đổi người ấy", "Điểm nào khiến bạn muốn họ khác đi?", "Điều gì bạn có thể chấp nhận và điều gì cần thỏa thuận?", established],
    [2, "Có câu hỏi nào bạn nên hỏi người ấy thường xuyên hơn?", "Tạo thói quen kiểm tra cảm xúc", "Vì sao câu hỏi đó quan trọng lúc này?", "Hai bạn muốn dành thời điểm nào để hỏi nhau?"],
    [2, "Điều gì ở người ấy có thể đã thay đổi nhưng bạn vẫn đang nhìn họ bằng hình ảnh cũ?", "Cập nhật hiểu biết về người ấy", "Bạn đang nghĩ điều gì về người ấy nhưng chưa hỏi lại cho chắc?", "Bạn có thể hỏi một câu nào để hiểu phiên bản hiện tại của họ?", established],
    [2, "Tuần này bạn có thể làm gì để người ấy cảm thấy được lắng nghe mà không bị sửa chữa?", "Biến lắng nghe thành hành động hằng ngày", "Thói quen phản hồi nào của bạn dễ làm họ khép lại?", "Hai bạn muốn dùng tín hiệu nào khi chỉ cần được nghe?", established],
    [3, "Mục tiêu cá nhân nào của người ấy cần bạn ủng hộ nhưng không can thiệp hoặc kiểm soát?", "Nhìn rõ đồng hành và làm thay", "Điều gì khiến bạn muốn tác động vào cách họ thực hiện?", "Sự hỗ trợ vừa đủ trong tháng này là gì?", established],
    [2, "Sau một tháng, dấu hiệu nào cho thấy bạn đã hiểu người ấy chính xác hơn thay vì chỉ đoán tốt hơn?", "Xem lại chất lượng thấu hiểu", "Bạn sẽ hỏi lại họ bằng cách nào để xác nhận?", "Nếu vẫn hiểu sai, bạn muốn sửa thói quen lắng nghe nào?", established],
  ]),
  ...questionGroup("moi-quan-he-hien-tai", [
    [1, "Nếu mô tả mối quan hệ hiện tại bằng một từ, bạn sẽ chọn từ nào?", "Gọi tên trạng thái quan hệ", "Điều gì khiến bạn chọn từ đó?", "Bạn muốn từ ấy thay đổi thành gì trong ba tháng tới?", established],
    [2, "Khoảnh khắc nào gần đây khiến bạn cảm thấy hai bạn thật sự là một đội?", "Hiểu rõ sự hợp tác đang có", "Mỗi người đã làm điều gì trong khoảnh khắc đó?", "Hai bạn có thể lặp lại cách phối hợp ấy ở đâu?", established],
    [2, "Điều gì đang làm khoảng cách giữa hai bạn lớn hơn một chút mỗi ngày?", "Nhìn thấy nguồn tạo khoảng cách", "Khoảng cách đó rõ nhất trong lúc nào?", "Một thay đổi nhỏ nào có thể bắt đầu thu hẹp nó?", established],
    [3, "Trong mối quan hệ này, bạn thấy mình đang cho nhiều hơn hay nhận nhiều hơn?", "Xem lại cảm giác cân bằng", "Bạn dựa vào điều gì để có cảm giác đó?", "Cách cân bằng nào thực tế hơn cho cả hai?", established],
    [3, "Có chuyện gì giữa hai bạn nhìn bên ngoài vẫn ổn nhưng thật ra bên trong không ổn không?", "Nhìn qua vẻ ngoài của quan hệ", "Ai đang phải cố gắng để giữ vẻ ổn đó?", "Hai bạn cần thừa nhận điều gì trước tiên?", established, true],
    [2, "Điều gì khiến bạn tiếp tục chọn mối quan hệ này ở hiện tại?", "Kết nối lại với lý do ở lại", "Lý do đó đến từ tình yêu, trách nhiệm hay thói quen?", "Bạn muốn nuôi dưỡng phần nào của lý do ấy?", established],
    [3, "Có giới hạn nào giữa hai bạn vẫn chưa được nói rõ không?", "Thống nhất những giới hạn chung", "Sự mơ hồ đó đã gây ra tình huống nào?", "Hai bạn có thể thống nhất một câu rõ ràng nào?", established],
    [2, "Bạn cảm thấy an toàn nhất trong mối quan hệ vào lúc nào?", "Hiểu rõ nền tảng an toàn", "Người ấy đã làm gì giúp bạn thả lỏng?", "Điều đó có thể trở thành thói quen chung không?", established],
    [3, "Gần đây hai bạn hay cãi hoặc hờn dỗi nhau vì chuyện gì nhất?", "Hiểu điều thật sự nằm sau cuộc cãi nhau", "Đằng sau chuyện đó, mỗi người thật sự muốn điều gì?", "Bạn có thể đổi lời phàn nàn thành một yêu cầu rõ ràng nào?", established],
    [2, "Bạn có đủ thời gian chất lượng với nhau ở nhịp sống hiện tại không?", "Xem hai bạn có thật sự dành thời gian cho nhau", "Khoảng thời gian nào đang bị việc khác chiếm mất?", "Một cuộc hẹn có thể thực hiện đều đặn là gì?", established],
    [3, "Điều gì bạn đang chấp nhận nhưng thật ra không thể chấp nhận lâu dài?", "Nhìn rõ thích nghi và chịu đựng", "Bạn đã hy vọng điều đó tự thay đổi thế nào?", "Bạn cần một cuộc thỏa thuận hay một quyết định?", committed, true],
    [2, "Khi bất đồng, hai bạn đang cùng giải quyết vấn đề hay cố thắng nhau?", "Xem hai bạn đang giải quyết vấn đề hay cố thắng nhau", "Dấu hiệu nào cho thấy cuộc nói chuyện chuyển thành thắng thua?", "Một nguyên tắc nào giúp hai bạn trở lại cùng phía?", established],
    [4, "Nếu mối quan hệ giữ nguyên như hiện tại trong một năm, bạn sẽ cảm thấy thế nào?", "Xem mối quan hệ hiện tại có thể kéo dài tốt không", "Điều gì khiến viễn cảnh đó dễ chịu hoặc đáng sợ?", "Thay đổi nào không thể tiếp tục trì hoãn?", committed, true],
    [1, "Một điều đang tốt lên giữa hai bạn mà bạn muốn ghi nhận là gì?", "Củng cố tiến bộ nhỏ", "Ai đã góp phần vào thay đổi đó?", "Hai bạn sẽ giữ đà này bằng việc gì?", established],
    [2, "Hai bạn muốn dành một khoảng kiểm tra cảm xúc cố định nào mỗi tuần?", "Tạo nhịp kết nối đều đặn", "Thời điểm nào ít bị công việc và điện thoại chen vào nhất?", "Ba câu ngắn nào hai bạn sẽ hỏi nhau trong lần kiểm tra đó?", established],
    [2, "Nếu chọn một việc để bắt đầu, một việc để dừng và một việc để tiếp tục, hai bạn sẽ chọn gì?", "Chuyển nhận xét thành ba lựa chọn rõ ràng", "Việc nào có ảnh hưởng lớn nhất đến cảm giác gần gũi?", "Ai sẽ chủ động nhắc lại thỏa thuận sau bảy ngày?", established],
    [3, "Nếu tuần này chỉ được cải thiện một điều trong mối quan hệ, hai bạn sẽ chọn điều gì?", "Tập trung vào thay đổi quan trọng nhất", "Vì sao điều đó cần được ưu tiên ngay lúc này?", "Bước nhỏ nhất có thể làm trong hai mươi bốn giờ là gì?", established],
    [2, "Sau một tháng, hai bạn sẽ dựa vào dấu hiệu nào để biết mình đang thật sự gần nhau hơn?", "Đặt dấu hiệu để biết mối quan hệ đang tốt lên", "Dấu hiệu ấy liên quan đến cảm xúc, thời gian hay hành vi?", "Ngày nào hai bạn sẽ ngồi lại để xem điều gì đã thay đổi?", established],
  ]),
  ...questionGroup("nguoi-cu-nguoi-moi", [
    [2, "Mối quan hệ cũ đã dạy bạn điều gì có ích cho tình yêu hiện tại?", "Chuyển bài học cũ thành giá trị mới", "Bạn đã áp dụng bài học đó ở điểm nào?", "Điều gì bạn vẫn cần làm khác đi?", established],
    [3, "Bạn đã thật sự hết vướng chuyện cũ hay mới chỉ ngừng liên lạc?", "Nhìn rõ kết thúc bên ngoài và bên trong", "Dấu hiệu nào cho thấy câu chuyện đã hoặc chưa khép lại?", "Bạn cần làm gì để bảo vệ mối quan hệ hiện tại?", established, true],
    [3, "Bạn có đang so sánh người hiện tại với người cũ ở điểm nào?", "Hiểu rõ sự so sánh âm thầm", "Sự so sánh đó có công bằng với người hiện tại không?", "Bạn muốn nhìn người hiện tại bằng tiêu chuẩn riêng nào?", established, true],
    [4, "Nếu người cũ chủ động quay lại, ranh giới của bạn sẽ là gì?", "Nói rõ lựa chọn và ranh giới", "Điều gì có thể khiến ranh giới đó lung lay?", "Người hiện tại cần biết phần nào để cảm thấy an toàn?", established, true],
    [3, "Có tổn thương nào từ người cũ vẫn làm bạn phản ứng mạnh với người hiện tại không?", "Không để chuyện cũ làm tổn thương người hiện tại", "Bạn thường phản ứng mạnh trong tình huống nào?", "Người hiện tại có thể hỗ trợ mà không phải gánh lỗi ra sao?", established, true],
    [2, "Người hiện tại mang đến điều lành mạnh nào mà bạn từng không có?", "Ghi nhận chất lượng mới của tình yêu", "Điều đó thay đổi cách bạn cảm nhận bản thân thế nào?", "Bạn muốn đáp lại sự lành mạnh ấy bằng việc gì?", established],
    [3, "Bạn còn liên lạc với người cũ vì lý do nào?", "Nói rõ ý nghĩa của liên hệ cũ", "Việc liên lạc đó là vì chuyện cần giải quyết hay vì bạn vẫn còn cảm xúc?", "Ranh giới nào công bằng cho tất cả người liên quan?", established, true],
    [3, "Điều gì thuộc quyền riêng tư về người cũ mà bạn muốn được tôn trọng?", "Nhìn rõ riêng tư và che giấu", "Vì sao phần đó cần được giữ riêng?", "Điều tối thiểu nào người hiện tại cần biết để an tâm?", established, true],
    [4, "Có cảm xúc nào dành cho người cũ mà bạn chưa xử lý xong?", "Thừa nhận phần cảm xúc còn lại", "Cảm xúc ấy là nhớ người, tiếc thời gian hay đau vì tổn thương?", "Bạn cần khoảng cách hoặc hành động nào để xử lý nó?", established, true],
    [2, "Bạn sợ người hiện tại lặp lại điều gì của người cũ?", "Nói nỗi sợ mà không quy chụp", "Người hiện tại đã thật sự làm điều đó chưa?", "Bạn có thể xin sự bảo đảm cụ thể nào?", established],
    [3, "Có khi nào người hiện tại phải chịu hậu quả từ lỗi của người cũ không?", "Nhìn lại cách chuyện cũ đang ảnh hưởng người hiện tại", "Điều đó thường xảy ra qua hành vi nào?", "Bạn muốn sửa lại với người hiện tại bằng cách nào?", established, true],
    [2, "Điều gì khiến bạn chắc chắn mình không muốn quay về mối quan hệ cũ?", "Kết nối với lựa chọn hiện tại", "Bạn đã thay đổi giá trị nào từ sau chia tay?", "Lựa chọn hiện tại đang phản ánh giá trị đó ra sao?", established],
    [3, "Bạn muốn người hiện tại hỏi về quá khứ bằng cách nào để không thấy bị tra xét?", "Thống nhất cách nói chuyện an toàn", "Kiểu câu hỏi nào khiến bạn lập tức muốn tự bảo vệ mình?", "Hai bạn có thể thống nhất quyền dừng ở đâu?", established],
    [4, "Có khả năng nào bạn vẫn chờ một lời xin lỗi hoặc sự công nhận từ người cũ?", "Hiểu rõ sự chờ đợi chưa kết thúc", "Nếu không bao giờ nhận được, bạn sẽ mất điều gì?", "Bạn có thể tự khép lại nhu cầu đó bằng cách lành mạnh nào?", established, true],
    [3, "Ranh giới nào với người cũ cần được hai bạn kiểm tra lại vì hoàn cảnh hiện tại đã thay đổi?", "Cập nhật ranh giới theo thực tế mới", "Điều gì trong hoàn cảnh mới làm ranh giới cũ không còn đủ rõ?", "Hai bạn có thể viết lại thỏa thuận đó bằng một câu nào?", established, true],
    [3, "Khi một vết thương cũ bị chạm lại, bạn muốn báo cho người hiện tại bằng tín hiệu nào?", "Ngăn quá khứ điều khiển phản ứng hiện tại", "Bạn thường nhận ra chuyện cũ đang làm mình phản ứng mạnh qua dấu hiệu nào?", "Người hiện tại nên làm gì và không nên làm gì lúc đó?", established, true],
    [2, "Điểm lành mạnh nào của tình yêu hiện tại bạn muốn chủ động phát triển thay vì xem là điều hiển nhiên?", "Nuôi lớn chất lượng tốt của mối quan hệ mới", "Hai bạn đã tạo ra điểm lành mạnh đó bằng hành vi nào?", "Tuần này bạn sẽ đáp lại điều ấy bằng việc gì?", established],
    [3, "Bạn muốn nhìn tình yêu hiện tại theo điều gì của riêng hai bạn, thay vì so với chuyện cũ?", "Không dùng chuyện cũ để đánh giá tình yêu hiện tại", "Sự so sánh cũ thường xuất hiện trong tình huống nào?", "Một câu nhắc chung nào giúp hai bạn quay về hiện tại?", established],
  ]),
  ...questionGroup("lich-su-hai-nguoi", [
    [1, "Kỷ niệm nào của hai bạn vẫn làm bạn mỉm cười ngay khi nhớ lại?", "Khơi lại ký ức kết nối", "Điều gì trong kỷ niệm đó rất riêng của hai bạn?", "Bạn muốn tạo một phiên bản mới của cảm giác ấy thế nào?", established],
    [2, "Khi nào bạn nhận ra người này đã trở nên quan trọng với mình?", "Nhớ lại bước ngoặt tình cảm", "Bạn đã thấy điều gì thay đổi trong bản thân?", "Người ấy có biết khoảnh khắc đó quan trọng đến vậy không?", established],
    [2, "Một giai đoạn khó nào hai bạn đã vượt qua tốt hơn mình tưởng?", "Hiểu rõ sức bền của mối quan hệ", "Điều gì đã giúp cả hai không buông?", "Bài học nào nên được giữ cho lần khó tới?", established],
    [3, "Lời hứa cũ nào giữa hai bạn vẫn còn ý nghĩa?", "Xem lại lời hứa theo hiện tại", "Hai bạn đang thực hiện lời hứa đó đến đâu?", "Nên giữ, sửa hay chủ động kết thúc lời hứa ấy?", established],
    [3, "Có chuyện cũ nào hai bạn đã bỏ qua nhưng trong lòng vẫn chưa hết đau không?", "Hiểu chuyện nào đã qua nhưng chưa thật sự ổn", "Điều gì vẫn khiến vết nứt đó đau trở lại?", "Hai bạn còn thiếu bước nào để chuyện đó được giải quyết rõ ràng hơn?", repair, true],
    [2, "Bạn đã thay đổi tích cực điều gì kể từ khi ở bên người ấy?", "Ghi nhận ảnh hưởng tốt", "Thay đổi đó đến từ sự hỗ trợ hay lựa chọn của chính bạn?", "Bạn muốn tiếp tục phát triển phần nào?", established],
    [3, "Có giai đoạn cũ nào của hai bạn mà bạn vẫn muốn giữ nguyên như trước không?", "Chấp nhận mối quan hệ đang thay đổi", "Bạn nhớ con người hay cảm giác của giai đoạn đó?", "Thay vì cố quay lại như cũ, hai bạn có thể tạo điều gì mới?", committed],
    [2, "Lần nào người ấy đã ở lại bên bạn đúng lúc nhất?", "Ghi nhận sự hiện diện đáng tin", "Sự ở lại đó có ý nghĩa gì với bạn?", "Bạn muốn cảm ơn họ bằng cách nào cụ thể?", established],
    [3, "Quyết định chung nào từng làm hai bạn gần nhau hơn?", "Hiểu rõ cách hợp tác hiệu quả", "Hai bạn đã chia vai và lắng nghe ra sao?", "Cách đó có thể áp dụng cho quyết định sắp tới không?", established],
    [3, "Có chuyện nào của hai bạn mà mỗi người nhớ một kiểu không?", "Tôn trọng hai trải nghiệm trong cùng sự kiện", "Sự khác biệt nằm ở sự kiện hay cảm xúc?", "Hai bạn có thể cùng giữ hai góc nhìn mà không phủ nhận nhau không?", established],
    [4, "Khoảnh khắc nào từng khiến bạn nghĩ đến việc rời đi?", "Hiểu giới hạn từng bị chạm tới", "Điều gì đã khiến bạn ở lại hoặc quay lại?", "Nguy cơ đó hiện đã được giải quyết đến đâu?", repair, true],
    [2, "Điều nhỏ nào ngày đầu hai bạn từng làm nhưng giờ đã quên?", "Khôi phục một nghi thức kết nối", "Vì sao điều đó biến mất?", "Hai bạn muốn mang điều gì trở lại theo cách phù hợp hiện tại?", established],
    [3, "Bạn nghĩ hai bạn đang cùng trưởng thành hay chỉ ngày càng quen với nhau hơn?", "Xem hai bạn đang cùng tiến lên hay chỉ ở bên nhau theo thói quen", "Bằng chứng nào cho thấy cả hai đang lớn lên?", "Lĩnh vực nào hai bạn đang đứng yên?", committed],
    [2, "Nếu viết tên một chương mới cho hai bạn, bạn sẽ đặt là gì?", "Tạo ý nghĩa chung cho giai đoạn tới", "Chương cũ cần khép lại điều gì?", "Hành động mở đầu cho chương mới là gì?", established],
    [2, "Bài học nào từ một lần khó khăn nên được biến thành nguyên tắc chung của hai bạn?", "Biến bài học cũ thành cách xử lý tốt hơn", "Lần đó hai bạn đã trả giá vì thiếu nguyên tắc nào?", "Hai bạn muốn viết nguyên tắc mới bằng câu ngắn nào?", established],
    [1, "Nghi thức nhỏ nào mỗi tuần có thể giúp hai bạn nhớ vì sao mình đã chọn nhau?", "Duy trì kết nối bằng ký ức tích cực", "Nghi thức ấy cần đơn giản đến mức nào để không bị bỏ?", "Ai sẽ chủ động bắt đầu trong tuần đầu tiên?", established],
    [3, "Lời hứa nào giữa hai bạn cần được cập nhật vì cả hai đã không còn như lúc ban đầu?", "Sửa lời hứa cho hợp với hai bạn bây giờ", "Phần nào của lời hứa vẫn còn đúng?", "Hai bạn muốn giữ, sửa hay khép lại lời hứa đó thế nào?", committed],
    [2, "Mỗi tháng, hai bạn muốn ghi nhận điều gì cho thấy mối quan hệ đang tốt lên?", "Tạo thói quen nhìn thấy tiến bộ", "Bằng chứng đó nên là cảm nhận hay hành vi có thể quan sát?", "Hai bạn sẽ lưu lại và nhắc nhau bằng cách nào?", established],
  ]),
  ...questionGroup("tuong-lai-cam-ket", [
    [1, "Một năm tới bạn muốn đời sống của hai bạn trông như thế nào?", "Tạo hình dung tương lai gần", "Điều gì trong bức tranh đó quan trọng nhất?", "Bước đầu tiên có thể làm trong tháng này là gì?", established],
    [2, "Với bạn, cam kết còn có nghĩa gì ngoài chuyện yêu nhau lâu dài?", "Nói rõ cam kết bằng hành vi", "Hành động nào khiến bạn tin vào cam kết?", "Hai bạn đang thể hiện điều đó đủ chưa?", established],
    [3, "Bạn muốn sống ở đâu nếu hai bạn cùng xây một mái nhà?", "Nói rõ kỳ vọng về nơi sống", "Điều gì ở nơi đó đáp ứng giá trị của bạn?", "Nếu mong muốn khác nhau, phần nào có thể linh hoạt?", committed],
    [3, "Bạn muốn có con, không muốn có con hay vẫn chưa chắc?", "Nói rõ mong muốn về con cái", "Điều gì đứng sau mong muốn hiện tại của bạn?", "Khi nào hai bạn cần quay lại quyết định này?", committed, true],
    [3, "Với bạn, kết hôn là điều mong muốn, có cũng được hay không cần thiết?", "Nói rõ suy nghĩ về hôn nhân", "Điều gì trong hôn nhân khiến bạn mong chờ hoặc e ngại?", "Hai bạn cần hiểu thêm điều gì trước khi quyết định?", committed, true],
    [2, "Ước mơ cá nhân nào bạn không muốn đánh mất khi đi cùng nhau?", "Giữ con người riêng trong tương lai chung", "Bạn sợ mối quan hệ sẽ làm ước mơ đó nhỏ lại thế nào?", "Người ấy có thể hỗ trợ mà không gánh thay ra sao?", established],
    [3, "Nếu một người có cơ hội lớn ở xa, hai bạn sẽ ưu tiên điều gì?", "Chuẩn bị cho xung đột giữa tình yêu và cơ hội", "Giới hạn thời gian hoặc khoảng cách nào là chấp nhận được?", "Tiêu chí nào giúp quyết định công bằng?", committed],
    [2, "Bạn muốn hai bạn được nhớ đến như một cặp đôi thế nào?", "Nói rõ giá trị chung", "Giá trị nào đang được sống rõ nhất?", "Giá trị nào mới chỉ là điều hai bạn nói?", established],
    [3, "Quyết định tương lai nào bạn đang âm thầm chờ người ấy chủ động?", "Nói thẳng về kỳ vọng ngầm thành cuộc nói chuyện", "Vì sao bạn chưa chủ động trước?", "Bạn có thể mở lời bằng một câu cụ thể nào?", committed],
    [4, "Có chuyện tương lai nào bạn sợ phải thừa nhận rằng hai bạn muốn khác nhau không?", "Nói thẳng về khác biệt lớn trong tương lai", "Khác biệt đó có thể thỏa hiệp hay không?", "Hai bạn cần thêm thông tin hay một quyết định?", committed, true],
    [2, "Bạn muốn phân chia việc chăm sóc nhà cửa trong tương lai theo nguyên tắc nào?", "Biến đời sống chung thành trách nhiệm chung", "Bạn đã mang theo kỳ vọng nào từ gia đình mình?", "Một cách chia thử trong hiện tại là gì?", committed],
    [3, "Tài chính cần ổn đến mức nào thì bạn mới thấy sẵn sàng cho chuyện lâu dài?", "Nói rõ điều kiện thực tế của cam kết", "Với bạn, ‘ổn’ là một con số cụ thể hay cảm giác không còn quá lo?", "Hai bạn có kế hoạch chung hay hai kế hoạch riêng?", committed],
    [2, "Khi một người thay đổi hướng đi, cam kết của hai bạn nên thích nghi ra sao?", "Xây cam kết linh hoạt", "Điều gì là cốt lõi không nên đổi?", "Điều gì nên được xem lại định kỳ?", committed],
    [3, "Trong mười năm tới, trách nhiệm nào với nhau bạn sẵn sàng nhận?", "Nói rõ phạm vi trách nhiệm lâu dài", "Trách nhiệm nào khiến bạn còn do dự?", "Hai bạn cần chuẩn bị thời gian, tiền bạc hay sự hỗ trợ nào từ bây giờ?", committed],
    [2, "Trong chín mươi ngày tới, bước chung nào sẽ khiến tương lai của hai bạn bớt mơ hồ hơn?", "Biến tương lai thành bước gần", "Điều gì khiến bước đó chưa được bắt đầu?", "Ai làm việc đầu tiên và hạn hoàn thành là khi nào?", established],
    [3, "Trở ngại nào trong kế hoạch tương lai cần được hỗ trợ nhưng không nên bị người ấy quyết định thay?", "Giữ quyền tự chủ khi cùng tiến lên", "Bạn muốn nhận loại hỗ trợ nào trong trở ngại đó?", "Ranh giới nào giúp sự hỗ trợ không biến thành kiểm soát?", committed],
    [3, "Quyết định tương lai nào cần một ngày xem lại cụ thể thay vì tiếp tục để ngỏ?", "Đặt thời hạn cho điều quan trọng", "Hai bạn còn thiếu thông tin hay sự sẵn sàng nào?", "Ngày xem lại và tiêu chí quyết định sẽ là gì?", committed],
    [2, "Sau sáu tháng, dấu hiệu nào cho thấy hai bạn đang tiến cùng hướng chứ không chỉ cùng ở một chỗ?", "Đo sự đồng hành trong tương lai", "Mục tiêu cá nhân và mục tiêu chung đang giao nhau ở đâu?", "Hai bạn sẽ kiểm tra tiến độ bằng cuộc trò chuyện nào?", committed],
  ]),
  ...questionGroup("gia-dinh-hai-ben", [
    [1, "Điều gì ở gia đình người ấy khiến bạn cảm thấy được chào đón?", "Ghi nhận điểm kết nối với gia đình", "Ai đã tạo cảm giác đó cho bạn?", "Bạn muốn đáp lại sự chào đón ấy thế nào?", established],
    [2, "Bạn muốn người yêu gần gũi với gia đình mình đến mức nào?", "Nói rõ mức độ gắn kết mong muốn", "Điều gì là đủ gần và điều gì là quá sâu?", "Hai bạn có thể thống nhất tần suất gặp gỡ nào?", established],
    [3, "Gia đình có đang hối thúc hoặc cản chuyện gì khiến bạn áp lực về tình cảm không?", "Hiểu áp lực từ gia đình", "Bạn đồng ý với kỳ vọng đó đến đâu?", "Ranh giới nào bạn sẵn sàng bảo vệ?", established],
    [3, "Nếu gia đình và người yêu có mâu thuẫn, bạn muốn mình xử lý thế nào?", "Nói rõ vai trò khi xung đột", "Với bạn, bảo vệ người yêu khác với bênh bất chấp ở điểm nào?", "Quy tắc trao đổi nào giúp không ai bị hạ thấp?", committed],
    [2, "Trách nhiệm nào với gia đình sẽ luôn được bạn ưu tiên?", "Nói rõ nghĩa vụ khó thay đổi", "Trách nhiệm đó cần thời gian, tiền bạc hay cảm xúc?", "Người ấy cần được tham gia quyết định ở mức nào?", committed],
    [3, "Chuyện riêng nào của hai bạn không nên kể cho gia đình?", "Thiết lập ranh giới thông tin", "Vì sao nội dung đó cần được giữ giữa hai bạn?", "Nếu cần hỗ trợ, hai bạn sẽ tìm ai an toàn hơn?", established],
    [2, "Bạn muốn được người ấy hỗ trợ thế nào khi gia đình gây áp lực?", "Biến mong đợi thành hỗ trợ cụ thể", "Bạn cần họ lắng nghe, lên tiếng hay cùng tìm giải pháp?", "Hành động nào có thể khiến tình hình tệ hơn?", established],
    [3, "Mẫu quan hệ của cha mẹ đã ảnh hưởng cách bạn yêu ra sao?", "Hiểu rõ điều đã học từ gia đình", "Điều nào bạn muốn giữ lại?", "Điều nào bạn muốn chủ động không lặp lại?", established],
    [2, "Ngày lễ và thời gian dành cho hai bên gia đình nên được chia thế nào?", "Chuẩn bị cho xung đột lịch và sự công bằng", "Điều gì khiến bạn thấy một bên bị bỏ quên?", "Nguyên tắc luân phiên nào có thể thử?", committed],
    [3, "Nếu gia đình không chấp nhận tình yêu của hai bạn, bạn có thể chịu áp lực đến đâu?", "Nói rõ khả năng bảo vệ mối quan hệ", "Điều gì bạn sẵn sàng đối thoại và điều gì không?", "Hai bạn cần kế hoạch an toàn hoặc độc lập nào?", established, true],
    [2, "Bạn muốn chăm sóc cha mẹ khi họ lớn tuổi theo cách nào?", "Nói thẳng về trách nhiệm tương lai ra ánh sáng", "Có thể cần bao nhiêu thời gian, tiền bạc hoặc người hỗ trợ?", "Việc đó sẽ ảnh hưởng đời sống chung ra sao?", committed],
    [3, "Có điều gì về gia đình mình khiến bạn sợ bị người ấy đánh giá?", "Tạo không gian không xấu hổ", "Bạn đã từng bị đánh giá về điều đó thế nào?", "Bạn cần được phản hồi bằng thái độ nào?", established, true],
    [2, "Hai bạn muốn tạo truyền thống gia đình mới nào cho riêng mình?", "Xây con người riêng của gia đình tương lai", "Truyền thống đó đại diện cho giá trị gì?", "Phiên bản nhỏ có thể bắt đầu ngay là gì?", committed],
    [3, "Khi người thân cần hỗ trợ tài chính, hai bạn nên quyết định theo nguyên tắc nào?", "Thống nhất trách nhiệm và giới hạn tiền bạc", "Mức nào cần cả hai đồng ý?", "Làm sao để từ chối mà vẫn tôn trọng gia đình?", committed],
    [2, "Tuần này bạn có thể làm gì để người ấy cảm thấy an toàn hơn khi ở cạnh gia đình mình?", "Tạo cảm giác được bảo vệ trong gia đình", "Tình huống nào thường khiến họ lạc lõng hoặc căng thẳng?", "Hai bạn muốn thống nhất tín hiệu hỗ trợ nào trước khi gặp gia đình?", established],
    [3, "Ranh giới nào với hai bên gia đình cần được xem lại khi mối quan hệ bước sang giai đoạn mới?", "Cập nhật ranh giới gia đình", "Ai đang chịu ảnh hưởng nhiều nhất từ ranh giới hiện tại?", "Hai bạn sẽ nói với gia đình bằng thông điệp thống nhất nào?", committed],
    [2, "Giá trị gia đình nào hai bạn muốn chủ động tạo mới thay vì lặp lại cách của cha mẹ?", "Xây con người riêng gia đình riêng", "Mỗi người muốn giữ lại và bỏ đi điều gì từ gia đình gốc?", "Một hành động nhỏ nào thể hiện giá trị mới ngay tháng này?", committed],
    [2, "Sau mỗi dịp gặp gia đình, hai bạn muốn hỏi nhau điều gì để không tích tụ khó chịu?", "Tạo nhịp phản hồi sau tương tác gia đình", "Câu hỏi nào giúp chia sẻ mà không biến thành phê phán người thân?", "Khi có vấn đề, ai sẽ trao đổi với gia đình của mình?", established],
  ]),
  ...questionGroup("cong-viec-muc-tieu", [
    [1, "Công việc hiện tại đang mang lại và lấy đi điều gì từ bạn?", "Hiểu tác động thật của công việc", "Phần nào ảnh hưởng trực tiếp đến mối quan hệ?", "Bạn cần được hỗ trợ hay thay đổi điều gì?", established],
    [2, "Thành công trong sự nghiệp có ý nghĩa gì với bạn?", "Nói rõ thành công cá nhân", "Bạn đang dùng tiêu chuẩn của mình hay của người khác?", "Mối quan hệ nên đứng ở đâu trong định nghĩa đó?"],
    [3, "Nếu một người kiếm nhiều tiền hơn, quyền quyết định có nên khác đi không?", "Không để thu nhập quyết định tiếng nói", "Bạn đã học quan niệm đó từ đâu?", "Nguyên tắc bình đẳng nào hai bạn muốn giữ?", committed],
    [2, "Mục tiêu cá nhân nào bạn muốn người ấy ủng hộ rõ hơn?", "Xin sự đồng hành cụ thể", "Bạn đang cần người ấy dành thời gian, động viên hay hỗ trợ việc gì?", "Sự ủng hộ nào là vừa đủ mà không gánh thay?", established],
    [3, "Bạn sẵn sàng hy sinh điều gì cho cơ hội nghề nghiệp của người ấy?", "Nói rõ giới hạn hy sinh", "Sự hy sinh đó có thời hạn nào?", "Đổi lại, bạn cần điều gì để không tích tụ bất mãn?", committed],
    [3, "Bạn có đang mang áp lực công việc về rồi trút lên người ấy không?", "Không để áp lực công việc làm người ấy bị tổn thương", "Ai đang phải nhận phần áp lực không thuộc về mình?", "Nghi thức chuyển trạng thái sau giờ làm là gì?", established],
    [2, "Hai bạn muốn cùng hoàn thành dự án chung nào?", "Tạo mục tiêu hợp tác có thể đo được", "Vì sao dự án đó có ý nghĩa với cả hai?", "Việc đầu tiên và người phụ trách là ai?", established],
    [3, "Có việc lo toan nào bạn vẫn âm thầm làm mà người ấy chưa nhận ra không?", "Nhìn thấy những việc lo toan không ai để ý", "Phần việc đó tốn năng lượng ra sao?", "Hai bạn có thể chia lại bằng danh sách cụ thể nào?", committed],
    [2, "Khi một người thất nghiệp hoặc kiệt sức, người còn lại nên hỗ trợ đến đâu?", "Chuẩn bị cho giai đoạn suy giảm năng lực", "Dấu hiệu nào cho thấy hỗ trợ đang thành gánh thay?", "Mốc xem lại kế hoạch nên là khi nào?", committed],
    [3, "Khoản nào hai bạn chi nhiều nhất và nó có đúng với điều cả hai coi trọng không?", "Đọc giá trị chung qua cách dùng tiền", "Khoản chi nào hiện chưa phù hợp với ưu tiên đó?", "Một điều chỉnh ngân sách có thể thử là gì?", committed],
    [4, "Có khoản nợ hoặc nghĩa vụ tài chính nào người ấy cần biết?", "Tạo minh bạch trước cam kết lớn", "Nghĩa vụ đó ảnh hưởng kế hoạch chung thế nào?", "Bạn muốn cùng xây kế hoạch xử lý ra sao?", committed, true],
    [2, "Bạn cần bao nhiêu thời gian riêng để phát triển sự nghiệp mà vẫn giữ kết nối?", "Cân bằng tập trung và hiện diện", "Thời điểm nào thiếu vắng trở thành khoảng cách?", "Hai bạn có thể đặt lịch kết nối tối thiểu nào?", established],
    [3, "Nếu mục tiêu nghề nghiệp của hai bạn xung đột, tiêu chí nào sẽ được ưu tiên?", "Thống nhất cách ra quyết định công bằng", "Yếu tố thời gian, tài chính hay cơ hội khó lặp lại quan trọng hơn?", "Khi nào quyết định này cần được xem lại?", committed],
    [2, "Bạn muốn hai bạn tiến tới mức an toàn tài chính nào cùng nhau?", "Biến mong muốn tài chính thành mục tiêu chung", "An toàn với bạn là một con số hay một trạng thái?", "Bước tiết kiệm hoặc tăng thu nhập đầu tiên là gì?", committed],
    [2, "Trong tuần này, sự hỗ trợ cụ thể nào từ người ấy sẽ giúp mục tiêu công việc của bạn tiến lên?", "Biến mong muốn hỗ trợ thành yêu cầu rõ", "Bạn cần thời gian, góp ý, động viên hay chia bớt việc?", "Khi nào hai bạn sẽ kiểm tra xem sự hỗ trợ đó có phù hợp?", established],
    [2, "Ranh giới nào với giờ làm việc sẽ bảo vệ thời gian kết nối của hai bạn tốt hơn?", "Giữ công việc không lấn hết đời sống chung", "Khung giờ nào đang dễ bị công việc chiếm nhất?", "Ngoại lệ nào được chấp nhận và cần báo trước ra sao?", established],
    [3, "Dự án chung nào trong ba tháng tới vừa giúp hai bạn phát triển vừa không làm ai kiệt sức?", "Chọn mục tiêu chung vừa sức", "Mỗi người muốn học hoặc đóng góp điều gì qua dự án đó?", "Các mốc nhỏ và cách chia vai công bằng là gì?", committed],
    [2, "Mỗi tháng hai bạn muốn nhìn vào chỉ số nào để biết công việc và tình cảm vẫn đang cân bằng?", "Theo dõi cân bằng bằng dấu hiệu rõ", "Chỉ số đó là thời gian, năng lượng hay mức độ hiện diện?", "Nếu lệch khỏi mức mong muốn, thay đổi đầu tiên sẽ là gì?", established],
  ]),
  ...questionGroup("so-thich-doi-song", [
    [1, "Hoạt động nhỏ nào luôn làm bạn vui hơn sau một ngày mệt?", "Hiểu cách nạp lại năng lượng", "Bạn thích làm một mình hay cùng người ấy?", "Khi nào hai bạn có thể tạo chỗ cho hoạt động đó?"],
    [1, "Có sở thích nào của người ấy mà bạn muốn hiểu thêm không?", "Tò mò về thế giới riêng của nhau", "Trước đây, điều gì khiến bạn chưa quan tâm đến sở thích đó?", "Bạn có thể tham gia một lần theo cách nào?"],
    [2, "Bạn cần bao nhiêu thời gian riêng mỗi tuần để vẫn là chính mình?", "Bảo vệ không gian cá nhân", "Bạn thường nhận ra mình thiếu thời gian riêng qua dấu hiệu nào?", "Hai bạn có thể thống nhất lịch riêng mà không tạo xa cách ra sao?", established],
    [2, "Thói quen hằng ngày nào của hai bạn đang nuôi dưỡng sự gần gũi?", "Nhìn thấy giá trị của nghi thức nhỏ", "Điều gì làm thói quen đó có ý nghĩa?", "Làm sao giữ nó khi cả hai bận hơn?", established],
    [2, "Có thói quen nào của người ấy làm bạn mệt nhưng bạn chưa nói rõ không?", "Chuyển khó chịu thành yêu cầu cụ thể", "Tác động thật của thói quen đó là gì?", "Bạn muốn đề nghị một thay đổi vừa sức nào?", established],
    [1, "Buổi hẹn lý tưởng của bạn ở nhịp sống hiện tại là gì?", "Thống nhất thời gian chất lượng thực tế", "Điều gì trong buổi hẹn khiến bạn cảm thấy kết nối?", "Hai bạn có thể thực hiện trong tuần nào?", established],
    [2, "Bạn thích lên kế hoạch trước hay để mọi thứ tự nhiên?", "Hiểu khác biệt về nhịp tổ chức", "Khi khác nhau, ai thường phải nhượng bộ?", "Một cách kết hợp cả hai kiểu là gì?"],
    [2, "Điện thoại có đang làm hai bạn ít chú ý đến nhau hơn không?", "Nhìn lại sự hiện diện khi ở cạnh nhau", "Lúc nào bạn thấy người ấy chú ý màn hình hơn mình?", "Hai bạn muốn tạo vùng không điện thoại nào?", established],
    [1, "Món ăn, bộ phim hoặc bài hát nào bạn muốn chia sẻ với người ấy?", "Tạo một điểm chạm vui và nhẹ", "Vì sao điều đó có ý nghĩa với bạn?", "Khi nào hai bạn cùng trải nghiệm?"],
    [3, "Bạn có đang bỏ một sở thích của mình chỉ để hợp với người ấy không?", "Xem mình có đang bỏ quên con người riêng không", "Bạn tự chọn hay cảm thấy bị kỳ vọng?", "Làm sao đưa sở thích đó trở lại mà vẫn tôn trọng nhau?", established],
    [2, "Mức độ gọn gàng nào khiến bạn thấy thoải mái trong không gian chung?", "Biến khác biệt sinh hoạt thành thỏa thuận", "Ai đang phải điều chỉnh nhiều hơn?", "Tiêu chuẩn tối thiểu chung có thể là gì?", committed],
    [2, "Bạn muốn dành cuối tuần cho nghỉ ngơi, xã hội hay trải nghiệm mới nhiều hơn?", "Hiểu ưu tiên phục hồi và kết nối", "Nhịp hiện tại đang nghiêng về phía ai?", "Một lịch luân phiên công bằng là gì?", established],
    [3, "Có niềm vui nào hai bạn từng có nhưng đã để đời sống bận rộn lấy mất?", "Khôi phục niềm vui chung", "Điều gì đã đẩy niềm vui đó ra ngoài?", "Phiên bản đơn giản hơn có thể bắt đầu lại thế nào?", established],
    [1, "Một ngày bình thường nhưng hạnh phúc với bạn trông ra sao?", "Hiểu định nghĩa hạnh phúc đời thường", "Người ấy xuất hiện ở phần nào của ngày đó?", "Điều gì trong bức tranh ấy có thể làm ngay hôm nay?"],
    [1, "Nghi thức mười lăm phút nào mỗi ngày có thể giúp hai bạn gặp lại nhau sau nhịp sống bận rộn?", "Tạo điểm chạm hằng ngày dễ duy trì", "Điều gì thường làm hai bạn bỏ qua mười lăm phút đó?", "Hai bạn muốn đặt nghi thức vào thời điểm và không gian nào?", established],
    [2, "Thói quen nhỏ nào hai bạn nên dừng vì nó đang âm thầm làm mất sự hiện diện?", "Loại bỏ một nguồn gây xa cách", "Thói quen đó mang lại điều gì nên hai bạn thấy khó bỏ?", "Hai bạn có thể thay nó bằng hành vi nào dễ thực hiện hơn?", established],
    [2, "Kỹ năng hoặc sở thích nào hai bạn muốn học cùng nhau trong ba tháng tới?", "Phát triển qua trải nghiệm chung", "Điều gì khiến hoạt động đó có ý nghĩa cho cả hai?", "Buổi thử đầu tiên sẽ diễn ra khi nào và ở đâu?", established],
    [2, "Cuối mỗi tuần, câu hỏi nào giúp hai bạn biết đời sống chung đang nuôi dưỡng hay làm hao mòn mình?", "Xem lại chất lượng đời sống thường ngày", "Mỗi người sẽ dựa vào dấu hiệu nào để trả lời thật?", "Một điều chỉnh cho tuần kế tiếp sẽ được chọn ra sao?", established],
  ]),
  ...questionGroup("du-lich-trai-nghiem", [
    [1, "Nơi nào bạn muốn đi cùng người ấy nhất trong hai năm tới?", "Chia sẻ mong muốn trải nghiệm", "Điều gì ở nơi đó hấp dẫn bạn?", "Bước tìm hiểu đầu tiên hai bạn có thể làm là gì?", established],
    [1, "Bạn thích chuyến đi nghỉ dưỡng hay khám phá nhiều hoạt động?", "Hiểu phong cách du lịch", "Điều gì giúp bạn thật sự được nghỉ?", "Một chuyến đi kết hợp hai phong cách sẽ trông ra sao?"],
    [2, "Ngân sách du lịch nào khiến bạn thoải mái mà không áp lực?", "Nói thẳng về kỳ vọng chi tiêu ra ánh sáng", "Bạn ưu tiên chỗ ở, đồ ăn hay trải nghiệm?", "Hai bạn sẽ chia chi phí theo nguyên tắc nào?", established],
    [2, "Khi kế hoạch chuyến đi thay đổi, bạn thường phản ứng thế nào?", "Hiểu cách thích nghi dưới áp lực", "Bạn cần điều gì để lấy lại bình tĩnh?", "Người ấy nên hỗ trợ hay để bạn tự xử lý?"],
    [2, "Trong chuyến đi, bạn muốn có thời gian riêng đến mức nào?", "Tôn trọng không gian cá nhân khi đi cùng", "Điều gì khiến thời gian riêng trở nên cần thiết?", "Hai bạn có thể báo trước nhu cầu đó ra sao?", established],
    [3, "Trong những chuyến đi chung, ai thường phải lo gần như mọi thứ?", "Chia việc chuẩn bị chuyến đi công bằng hơn", "Phần việc nào đang chưa được chia đều?", "Chuyến tới hai bạn muốn chia vai thế nào?", established],
    [1, "Trải nghiệm mới nào bạn muốn thử cùng người ấy ít nhất một lần?", "Tạo sự mới mẻ có chủ đích", "Bạn mong cảm giác gì từ trải nghiệm đó?", "Điều kiện nào giúp cả hai thấy an toàn khi thử?"],
    [2, "Điều gì dễ khiến hai bạn cãi nhau nhất khi đi xa?", "Chuẩn bị cho điểm căng thẳng lặp lại", "Mỗi người thường bảo vệ nhu cầu gì?", "Quy tắc nào nên thống nhất trước chuyến đi?", established],
    [2, "Bạn muốn lưu giữ kỷ niệm bằng ảnh hay bằng sự hiện diện nhiều hơn?", "Cân bằng ghi lại và sống trong khoảnh khắc", "Khi nào việc chụp ảnh làm bạn mệt?", "Hai bạn có thể thống nhất khoảng thời gian chụp nào?"],
    [3, "Nếu chỉ một người đủ khả năng chi trả chuyến đi, bạn muốn xử lý thế nào?", "Giữ công bằng khi tài chính khác nhau", "Điều gì có thể làm người nhận thấy mắc nợ?", "Thỏa thuận nào giúp cả hai thoải mái?", established],
    [2, "Chuyến đi nào trong quá khứ đã cho bạn bài học về cách đồng hành?", "Rút kinh nghiệm từ trải nghiệm thật", "Điều gì bạn muốn làm khác lần sau?", "Bạn muốn người ấy hiểu bài học nào trước khi đi?", established],
    [1, "Nếu có một ngày hoàn toàn tự do ở nơi lạ, bạn muốn hai bạn làm gì?", "Khơi gợi trí tưởng tượng chung", "Hoạt động nào nhất định phải có?", "Một phiên bản gần nhà có thể làm cuối tuần này là gì?"],
    [3, "Bạn có sẵn sàng chuyển nơi sống để cùng người ấy trải nghiệm một vùng đất mới?", "Khám phá mức linh hoạt về nơi sống", "Điều kiện nào khiến bạn đồng ý hoặc từ chối?", "Thời hạn thử nghiệm hợp lý là bao lâu?", committed],
    [2, "Sau mỗi chuyến đi, bạn muốn mang điều gì trở về cho đời sống hằng ngày?", "Biến trải nghiệm thành kết nối lâu dài", "Kỷ niệm nào thường phai nhanh nhất?", "Hai bạn có thể tạo một nghi thức sau chuyến đi nào?", established],
    [1, "Một chuyến đi nhỏ nào trong tháng tới đủ mới mẻ nhưng vẫn phù hợp ngân sách và sức của cả hai?", "Biến mong muốn trải nghiệm thành kế hoạch gần", "Mỗi người mong nhận được cảm giác gì từ chuyến đi đó?", "Bước đặt lịch hoặc chuẩn bị đầu tiên là gì?", established],
    [2, "Trong chuyến đi kế tiếp, hai bạn muốn chia lại vai trò chuẩn bị như thế nào?", "Chia công việc du lịch công bằng", "Phần việc nào từng khiến một người mệt hoặc bị động?", "Danh sách trách nhiệm tối thiểu của mỗi người là gì?", established],
    [2, "Hai bạn muốn dành một khoản đều đặn nào cho trải nghiệm chung mà không gây áp lực tài chính?", "Tạo quỹ trải nghiệm thực tế", "Mức đóng góp nào công bằng với khả năng của từng người?", "Bao lâu hai bạn sẽ xem lại mục tiêu và số tiền?", established],
    [2, "Sau một chuyến đi, hai bạn muốn đánh giá điều gì để lần sau hiểu nhau hơn?", "Biến trải nghiệm thành bài học quan hệ", "Khoảnh khắc nào cho thấy hai bạn phối hợp tốt hoặc chưa tốt?", "Một điều nên giữ và một điều nên đổi cho chuyến sau là gì?", established],
  ]),
  ...questionGroup("than-mat-chuyen-ay", [
    [2, "Điều gì giúp bạn cảm thấy an toàn và thoải mái khi gần gũi cơ thể?", "Nói rõ điều kiện an toàn và đồng thuận", "Dấu hiệu nào cho thấy cơ thể bạn đang thoải mái?", "Người ấy nên hỏi thế nào để biết bạn vẫn đang thoải mái và đồng ý?", established, true],
    [2, "Bạn muốn được hỏi về sự đồng thuận bằng lời nói như thế nào?", "Giúp việc hỏi và xác nhận trở nên tự nhiên", "Câu hỏi nào khiến bạn dễ trả lời thật?", "Hai bạn có thể dùng tín hiệu dừng nào rõ ràng?", established, true],
    [3, "Có giới hạn thân mật nào bạn muốn nói rõ hơn?", "Đặt ranh giới không cần biện minh", "Điều gì khiến giới hạn đó quan trọng với bạn?", "Bạn muốn người ấy phản hồi thế nào khi nghe giới hạn?", established, true],
    [2, "Bạn thường cần kết nối cảm xúc trước hay sau khi gần gũi?", "Hiểu nhịp kết nối quanh sự thân mật", "Hình thức kết nối nào có ý nghĩa nhất?", "Hai bạn có thể tạo thói quen chăm sóc nào?", established, true],
    [3, "Điều gì khiến bạn khó nói ra mong muốn thân mật của mình?", "Giảm xấu hổ khi trao đổi mong muốn", "Bạn sợ bị đánh giá hoặc từ chối ở điểm nào?", "Một cách mở lời nhẹ hơn với bạn là gì?", established, true],
    [2, "Khi không muốn gần gũi, bạn muốn được tôn trọng bằng cách nào?", "Hiểu rằng từ chối không có nghĩa là hết yêu", "Phản ứng nào của người ấy có thể làm bạn thấy có lỗi?", "Hai bạn có thể chuyển sang hình thức kết nối nào khác?", established, true],
    [3, "Hai bạn có khác nhau về mức độ muốn gần gũi không và chuyện đó đang ảnh hưởng ra sao?", "Nói về khác biệt mà không đổ lỗi", "Mỗi người đang cách hiểu sự khác nhau đó thế nào?", "Hai bạn có thể thống nhất cách nào để không ai bị ép hoặc bị bỏ quên?", established, true],
    [3, "Bạn có cảm thấy cơ thể mình được trân trọng trong mối quan hệ này không?", "Xem lại trải nghiệm tôn trọng cơ thể", "Lời nói hoặc hành vi nào tạo cảm giác đó?", "Điều gì cần dừng hoặc thay đổi?", established, true],
    [2, "Bạn muốn được chăm sóc cảm xúc thế nào sau những khoảnh khắc thân mật?", "Nói rõ nhu cầu chăm sóc sau gần gũi", "Bạn cần lời nói, tiếp xúc hay không gian?", "Người ấy có thể nhớ nhu cầu đó bằng tín hiệu nào?", established, true],
    [3, "Hai bạn đã đủ thoải mái để nói về bảo vệ sức khỏe tình dục chưa?", "Nói thẳng về an toàn sức khỏe vào cuộc nói chuyện bình thường", "Phần nào vẫn khiến bạn ngại hoặc né tránh?", "Việc kiểm tra hoặc bảo vệ nào cần thống nhất?", established, true],
    [2, "Hình thức âu yếm không dẫn đến chuyện ấy nào làm bạn thấy được yêu?", "Mở rộng định nghĩa về thân mật", "Điều gì trong sự âu yếm đó làm bạn thả lỏng?", "Hai bạn muốn dành chỗ cho điều đó khi nào?", established, true],
    [4, "Bạn có từng đồng ý gần gũi dù trong lòng thật sự không muốn không?", "Nhìn lại những lần mình đồng ý vì ngại từ chối", "Điều gì khiến bạn khó nói không trong lúc đó?", "Ranh giới hoặc tín hiệu nào cần được thiết lập ngay?", established, true],
    [3, "Có trải nghiệm thân mật nào khiến bạn cần được lắng nghe mà không bị hỏi sâu?", "Tôn trọng quyền kiểm soát câu chuyện cá nhân", "Bạn muốn chia sẻ đến mức nào là đủ?", "Người ấy có thể tạo an toàn mà không yêu cầu chi tiết ra sao?", established, true],
    [2, "Sự thân mật lý tưởng với bạn bắt đầu từ điều gì ngoài phòng ngủ?", "Kết nối thân mật với đời sống cảm xúc", "Hành động ban ngày nào giúp bạn gần gũi hơn?", "Hai bạn có thể nuôi dưỡng điều đó đều đặn thế nào?", established, true],
    [3, "Nhu cầu hoặc ranh giới thân mật nào của bạn đã thay đổi gần đây?", "Cập nhật sự đồng thuận theo hiện tại", "Điều gì trong cơ thể hoặc cảm xúc báo cho bạn về thay đổi đó?", "Bạn muốn nói thay đổi này bằng câu nào để không bị hiểu là từ chối tình cảm?", established, true],
    [2, "Hành động chăm sóc nào ngoài chuyện ấy giúp bạn cảm thấy gần gũi hơn mỗi ngày?", "Nuôi dưỡng thân mật ngoài tiếp xúc tình dục", "Điều gì ở hành động đó làm bạn cảm thấy được chọn và trân trọng?", "Hai bạn có thể đưa hành động ấy vào nhịp sống nào?", established, true],
    [3, "Hai bạn muốn tạo thói quen nói về mong muốn và giới hạn thân mật vào thời điểm nào?", "Giúp chuyện thân mật được nói ra tự nhiên hơn", "Điều kiện nào giúp cuộc nói chuyện không diễn ra trong áp lực?", "Câu mở đầu nào khiến cả hai dễ trả lời thật hơn?", established, true],
    [3, "Sau một tháng, dấu hiệu nào cho thấy sự thân mật đang an toàn và thỏa mãn hơn cho cả hai?", "Xem cả hai có đang thấy an toàn và thoải mái", "Mỗi người sẽ tự đánh giá bằng cảm xúc hay tín hiệu cơ thể nào?", "Nếu câu trả lời khác nhau, hai bạn sẽ điều chỉnh mà không quy lỗi ra sao?", established, true],
  ]),
  ...questionGroup("kho-khan-han-gan", [
    [2, "Mâu thuẫn nào giữa hai bạn đang lặp lại nhiều nhất?", "Gọi tên vòng lặp thay vì lỗi cá nhân", "Điểm bắt đầu quen thuộc của vòng lặp là gì?", "Hai bạn có thể dừng nó sớm ở bước nào?", repair],
    [3, "Sau cơn giận gần đây nhất, thật ra bạn đã buồn, sợ hay tủi thân vì điều gì?", "Hiểu cảm xúc thật nằm sau cơn giận", "Lúc đó, điều bạn cần nhưng không nhận được là gì?", "Bạn có thể nói lại nhu cầu đó mà không công kích ra sao?", repair],
    [3, "Có chuyện gì bạn cần người ấy nhận lỗi và sửa, chứ không chỉ giải thích không?", "Nhìn rõ giải thích và chịu trách nhiệm", "Hậu quả của việc đó đối với bạn là gì?", "Hành động sửa chữa nào có thể quan sát được?", repair, true],
    [2, "Một lời xin lỗi có ý nghĩa với bạn cần chứa điều gì?", "Thống nhất ngôn ngữ xin lỗi", "Bạn cần nghe sự thừa nhận, hối tiếc hay kế hoạch thay đổi?", "Người ấy có thể kiểm tra mình đã hiểu đúng ra sao?", repair],
    [3, "Có lời xin lỗi nào bạn đã nhận nhưng vẫn chưa cảm thấy được chữa lành?", "Hiểu rõ phần sửa chữa còn thiếu", "Điều gì trong lời xin lỗi đã không chạm đến tổn thương?", "Bạn cần hành động tiếp theo nào?", repair, true],
    [2, "Khi tranh cãi quá căng, bạn cần tạm dừng trong bao lâu?", "Thống nhất cách nghỉ mà không bỏ rơi", "Bạn cần lời hẹn quay lại cụ thể thế nào?", "Tín hiệu nào cho thấy cả hai đã sẵn sàng nói tiếp?", established],
    [3, "Cách tự bảo vệ nào của bạn đang làm hai bạn khó làm lành hơn?", "Chịu trách nhiệm cho phần của mình", "Bạn đang cố bảo vệ điều gì khi làm vậy?", "Bạn muốn thử phản ứng khác nào lần tới?", repair],
    [3, "Điều gì khiến bạn chưa thể tin thay đổi của người ấy là bền vững?", "Nói rõ bằng chứng cần cho lòng tin", "Bạn đã thấy tiến bộ nào dù còn nhỏ?", "Mốc thời gian hoặc hành vi nào giúp đánh giá công bằng?", repair, true],
    [4, "Có tổn thương nào cứ bị nhắc lại vì người bị đau vẫn chưa thấy mình được hiểu không?", "Hiểu vì sao chuyện cũ vẫn còn đau", "Điều đau nhất là việc đã xảy ra hay điều nó nói về bạn?", "Người ấy cần nói lại điều gì để bạn thấy mình được hiểu?", repair, true],
    [2, "Hai bạn thật sự muốn sửa lại mối quan hệ hay chỉ đang sợ chia tay?", "Hiểu lý do hai bạn đang cố hàn gắn", "Dấu hiệu nào cho thấy cả hai thật sự đang làm việc?", "Cam kết ngắn hạn nào có thể chứng minh thiện chí?", repair, true],
    [3, "Có giới hạn nào cần được đặt ra để việc hàn gắn an toàn hơn?", "Đặt cấu trúc bảo vệ trong quá trình sửa chữa", "Điều gì sẽ xảy ra nếu giới hạn tiếp tục bị vượt qua?", "Ai hoặc nguồn hỗ trợ nào cần được đưa vào?", repair, true],
    [2, "Một thay đổi nhỏ nào của người ấy bạn đã nhìn thấy nhưng chưa ghi nhận?", "Củng cố tiến bộ thật", "Vì sao bạn chưa nói ra sự ghi nhận đó?", "Bạn muốn nói lời ghi nhận bằng cách nào ngay hôm nay?", repair],
    [4, "Điều gì sẽ khiến bạn biết đã đến lúc không nên tiếp tục hàn gắn?", "Hiểu rõ giới hạn của việc ở lại", "Giới hạn đó liên quan đến an toàn, tôn trọng hay niềm tin?", "Bạn cần kế hoạch hỗ trợ nào nếu giới hạn bị chạm tới?", repair, true],
    [2, "Trong bảy ngày tới, hai bạn có thể cùng sửa một việc cụ thể nào?", "Biến hiểu biết thành hành động gần", "Việc đó đủ nhỏ để hoàn thành chưa?", "Khi nào hai bạn sẽ kiểm tra lại kết quả?", repair],
    [2, "Trong bảy ngày tới, hành vi sửa chữa nào cần được lặp lại để lời xin lỗi trở nên đáng tin hơn?", "Biến xin lỗi thành bằng chứng thay đổi", "Hành vi đó cần xảy ra trong tình huống cụ thể nào?", "Khi nào hai bạn sẽ nhìn lại mà không biến thành kiểm tra hoặc bắt lỗi?", repair],
    [3, "Khi vòng mâu thuẫn quen thuộc bắt đầu, mỗi người sẽ làm gì để dừng nó sớm hơn?", "Thống nhất kế hoạch ngắt vòng lặp", "Dấu hiệu đầu tiên nào báo rằng vòng lặp đã khởi động?", "Câu tạm dừng và thời điểm quay lại sẽ được thống nhất thế nào?", repair],
    [3, "Phần thay đổi nào thuộc trách nhiệm riêng của bạn và không thể tiếp tục chờ người ấy làm trước?", "Nhận trách nhiệm cá nhân trong hàn gắn", "Điều gì khiến bạn đã trì hoãn phần việc đó?", "Bước đầu tiên có thể quan sát được trong tuần này là gì?", repair],
    [3, "Sau ba mươi ngày, điều gì cho thấy hai bạn đang tốt lên thật chứ không chỉ tạm hết cãi nhau?", "Nhìn rõ thay đổi thật với yên ổn tạm thời", "Hai bạn cần nhìn vào mức an toàn, hành vi hay lòng tin?", "Nếu chưa có tiến triển, quyết định hoặc hỗ trợ tiếp theo là gì?", repair, true],
  ]),
  ...questionGroup("qua-tang-tinh-yeu", [
    [1, "Nếu hôm nay được nhận một món quà không cần tốn tiền, bạn muốn nhận điều gì từ người ấy?", "Quà tặng – hiểu điều bạn đang cần", "Vì sao điều đó làm bạn vui ngay lúc này?", "Người ấy có thể tặng món quà đó cho bạn bằng cách nào?"],
    [1, "Bạn thích được tặng quà bất ngờ hay muốn người ấy hỏi trước cho chắc?", "Quà tặng – hiểu mức độ thích bất ngờ", "Kiểu bất ngờ nào làm bạn vui và kiểu nào làm bạn áp lực?", "Người ấy nên hỏi hoặc dò ý bạn theo cách nào?"],
    [2, "Giữa quà đắt tiền và quà tự làm có nhiều công sức, bạn dễ cảm động vì món nào hơn?", "Quà tặng – hiểu giá trị bạn coi trọng", "Bạn quan tâm giá tiền, công sức hay ý nghĩa phía sau món quà hơn?", "Người ấy cần nhớ điều gì khi chọn quà cho bạn?", established],
    [1, "Món quà nào bạn từng nhận khiến bạn nhớ lâu nhất?", "Quà tặng – tìm hiểu kỷ niệm đáng nhớ", "Điều làm bạn nhớ là món đồ hay cảm giác lúc được tặng?", "Người ấy có thể học được điều gì từ món quà đó?"],
    [2, "Bạn có từng không thích món quà người ấy tặng nhưng vẫn giả vờ vui không?", "Quà tặng – giúp hai bạn nói thật mà không làm đau nhau", "Lúc đó, bạn ngại nói thật vì điều gì?", "Lần sau bạn muốn góp ý thế nào để người ấy không buồn?", established],
    [1, "Bạn có thích hai bạn cùng làm một danh sách món quà mong muốn để đỡ phải đoán không?", "Quà tặng – thống nhất cách chọn quà dễ hơn", "Danh sách đó nên ghi cụ thể hay chỉ gợi ý?", "Hai bạn muốn cập nhật danh sách vào dịp nào?"],
    [2, "Dịp nào bạn thật sự mong có quà và dịp nào chỉ cần ở bên nhau là đủ?", "Quà tặng – hiểu những ngày quan trọng", "Nếu người ấy quên một dịp quan trọng, bạn sẽ buồn vì điều gì nhất?", "Hai bạn muốn nhắc nhau các ngày đó bằng cách nào?", established],
    [1, "Bạn có thích nhận những món quà nhỏ vào ngày bình thường không?", "Quà tặng – hiểu niềm vui bất chợt", "Món quà nhỏ nào khiến bạn thấy được nhớ đến?", "Tần suất thế nào là dễ thương mà không thành áp lực?"],
    [1, "Bạn thích quà hữu ích để dùng hằng ngày hay quà lãng mạn để giữ làm kỷ niệm?", "Quà tặng – hiểu kiểu quà phù hợp", "Có món nào vừa hữu ích vừa có ý nghĩa với bạn không?", "Người ấy nên ưu tiên kiểu nào trong dịp sắp tới?"],
    [2, "Bạn thích nhận một món đồ hay một trải nghiệm chung như đi ăn, đi chơi hoặc học điều mới?", "Quà tặng – hiểu bạn thích đồ vật hay trải nghiệm", "Vì sao lựa chọn đó hợp với bạn hơn?", "Trải nghiệm nào hai bạn có thể tặng nhau trong thời gian gần nhất?"],
    [2, "Bạn thích được tặng quà riêng tư hay trước mặt nhiều người?", "Quà tặng – tôn trọng cách nhận quà", "Điều gì ở cách còn lại khiến bạn ngại?", "Người ấy nên trao quà thế nào để bạn thoải mái nhất?", established],
    [2, "Có món quà kỷ niệm nào bạn nhất định muốn giữ dù đã cũ không?", "Quà tặng – hiểu giá trị tình cảm của đồ vật", "Món đó gắn với câu chuyện nào của bạn?", "Người ấy nên làm gì để tôn trọng những kỷ niệm như vậy?", established],
    [3, "Nếu thu nhập hai bạn chênh lệch, ngân sách tặng quà nên thống nhất thế nào để không ai áp lực?", "Quà tặng – thống nhất mức chi phù hợp", "Mức quà nào khiến bạn vui và mức nào làm bạn thấy mắc nợ?", "Hai bạn muốn đặt giới hạn tiền quà cho những dịp lớn không?", committed],
    [2, "Nếu nhận món quà không hợp, bạn muốn giữ, đổi hay nói thẳng để lần sau chọn đúng hơn?", "Quà tặng – xử lý món quà không phù hợp", "Cách nói nào khiến cả hai ít ngại nhất?", "Hai bạn có đồng ý rằng đổi quà không có nghĩa là chê tấm lòng không?", established],
    [2, "Khi tặng quà cho gia đình người ấy, bạn muốn hai bạn bàn với nhau đến mức nào?", "Quà tặng – phối hợp khi tặng quà cho gia đình", "Ai hiểu sở thích và phép lịch sự của gia đình đó hơn?", "Ngân sách và người đứng tên món quà nên thống nhất ra sao?", established],
    [3, "Bạn có chấp nhận dùng quà để xin lỗi sau khi làm người ấy tổn thương không?", "Quà tặng – phân biệt quà với việc sửa lỗi", "Ngoài món quà, bạn cần lời nói hoặc hành động sửa lỗi nào?", "Khi nào món quà làm bạn thấy được quan tâm và khi nào giống như né tránh vấn đề?", established],
    [2, "Nếu người ấy quên tặng quà vào ngày bạn mong chờ, bạn muốn nói thế nào?", "Quà tặng – nói thất vọng mà không công kích", "Bạn buồn vì thiếu món quà hay vì cảm giác mình không được nhớ đến?", "Người ấy có thể làm gì để bù lại đúng điều bạn cần?", established],
    [1, "Ba gợi ý nào sẽ giúp người ấy chọn quà cho bạn đúng hơn từ lần sau?", "Quà tặng – tạo gợi ý rõ ràng", "Bạn muốn gợi ý về màu sắc, kích thước, thương hiệu hay sở thích nào?", "Bạn cũng muốn hỏi người ấy ba gợi ý nào?"],
  ]),
  ...questionGroup("cuoi-xin-hon-nhan", [
    [3, "Bạn có thật sự muốn kết hôn không và lý do lớn nhất là gì?", "Cưới xin – nói rõ mong muốn kết hôn", "Bạn mong điều gì sẽ thay đổi sau khi cưới?", "Có điều gì về hôn nhân khiến bạn còn sợ hoặc do dự?", committed],
    [2, "Bạn muốn hai bạn quen nhau bao lâu hoặc đạt điều gì rồi mới tính chuyện cưới?", "Cưới xin – hiểu thời điểm phù hợp", "Mốc đó quan trọng với bạn vì sao?", "Nếu thời điểm mong muốn khác nhau, hai bạn muốn bàn lại thế nào?", established],
    [3, "Dấu hiệu nào khiến bạn biết mình đã sẵn sàng cưới người này?", "Cưới xin – hiểu cảm giác sẵn sàng", "Bạn còn thiếu sự chắc chắn nào ở bản thân hoặc mối quan hệ?", "Hai bạn có thể cùng chuẩn bị điều gì ngay từ bây giờ?", committed],
    [2, "Bạn thích đám cưới đông vui, hoành tráng hay nhỏ gọn, ấm cúng?", "Cưới xin – hiểu kiểu đám cưới mong muốn", "Chi tiết nào trong ngày cưới bạn nhất định muốn có?", "Điều gì bạn sẵn sàng bỏ bớt để cả hai đỡ mệt và tốn kém?", committed],
    [3, "Hai bạn muốn chi tối đa bao nhiêu cho đám cưới để sau đó không bị áp lực?", "Cưới xin – thống nhất ngân sách đám cưới", "Khoản nào bạn muốn đầu tư và khoản nào có thể tiết kiệm?", "Ai sẽ theo dõi chi phí và hai bạn duyệt khoản lớn ra sao?", committed],
    [4, "Bạn có chấp nhận vay tiền để tổ chức đám cưới không?", "Cưới xin – nói rõ giới hạn nợ vì đám cưới", "Mức nợ nào là hoàn toàn không chấp nhận được với bạn?", "Nếu ngân sách thiếu, hai bạn sẽ thu nhỏ phần nào trước?", committed, true],
    [3, "Nếu hai bên gia đình muốn tổ chức khác với ý hai bạn, ai sẽ là người trao đổi?", "Cưới xin – giữ tiếng nói chung trước gia đình", "Ý kiến nào của gia đình bạn thấy nên tôn trọng?", "Giới hạn nào hai bạn cần cùng bảo vệ?", committed, true],
    [2, "Bạn có mong chờ màn cầu hôn hoặc lễ đính hôn theo cách đặc biệt nào không?", "Cưới xin – hiểu mong đợi trước ngày cưới", "Điều gì làm khoảnh khắc đó có ý nghĩa với bạn?", "Bạn muốn bất ngờ đến mức nào và chuyện gì nên bàn trước?", committed],
    [3, "Danh sách khách mời nên ưu tiên người thân, bạn bè hay mối quan hệ của gia đình?", "Cưới xin – thống nhất cách mời khách", "Mỗi bên có số lượng khách tối đa bao nhiêu thì hợp lý?", "Nếu phải cắt bớt, hai bạn muốn dựa vào nguyên tắc nào?", committed],
    [2, "Trong lúc chuẩn bị đám cưới, bạn muốn chia việc với người ấy thế nào?", "Cưới xin – chia việc chuẩn bị công bằng", "Phần việc nào bạn muốn tự quyết và phần nào cần cùng chốt?", "Nếu một người quá tải, hai bạn sẽ báo và chia lại ra sao?", committed],
    [4, "Có phong tục, tôn giáo hoặc nghi lễ gia đình nào bạn nhất định muốn giữ khi cưới không?", "Cưới xin – tôn trọng khác biệt gia đình và niềm tin", "Vì sao điều đó quan trọng với bạn hoặc gia đình bạn?", "Nếu hai bên khác nhau, phần nào có thể kết hợp hoặc giản lược?", committed, true],
    [2, "Với bạn, đăng ký kết hôn và tổ chức lễ cưới phần nào quan trọng hơn?", "Cưới xin – hiểu ý nghĩa của thủ tục và buổi lễ", "Bạn muốn hai việc đó diễn ra gần nhau hay không cần?", "Hai bạn cần chuẩn bị giấy tờ hoặc kế hoạch nào trước?", committed],
    [3, "Sau khi cưới, bạn muốn sống riêng, sống gần hay sống chung với gia đình?", "Cưới xin – nói rõ nơi ở sau hôn nhân", "Lựa chọn đó giúp và làm khó hai bạn ở điểm nào?", "Nếu chưa đủ điều kiện sống như mong muốn, kế hoạch tạm thời là gì?", committed],
    [4, "Sau khi cưới, tiền chung và tiền riêng nên được chia thế nào?", "Cưới xin – thống nhất cách quản lý tiền", "Khoản nào bắt buộc phải bàn với nhau trước khi chi?", "Thu nhập, nợ và tiết kiệm cần minh bạch đến mức nào?", committed, true],
    [3, "Sau khi cưới, việc nhà và chăm sóc gia đình nên chia theo thời gian hay khả năng của mỗi người?", "Cưới xin – chia trách nhiệm đời sống chung", "Việc nào bạn sẵn sàng phụ trách lâu dài?", "Hai bạn sẽ làm gì nếu một người thấy mình đang gánh quá nhiều?", committed],
    [4, "Hai bạn có cùng mong muốn về chuyện có con và thời điểm có con không?", "Cưới xin – nói rõ mong muốn về con cái", "Nếu chưa cùng ý, điều gì mỗi người cần được lắng nghe trước?", "Khi nào hai bạn muốn quay lại nói chuyện này một cách nghiêm túc?", committed, true],
    [4, "Nếu gia đình hỗ trợ tiền cưới hoặc nhà ở nhưng kèm điều kiện, bạn có nhận không?", "Cưới xin – hiểu giới hạn khi nhận hỗ trợ", "Điều kiện nào có thể chấp nhận và điều kiện nào không?", "Hai bạn sẽ trả lời gia đình bằng một ý chung nào?", committed, true],
    [2, "Bạn muốn tuần trăng mật đơn giản để nghỉ ngơi hay một chuyến đi đáng nhớ dù tốn hơn?", "Cưới xin – hiểu ưu tiên sau ngày cưới", "Ngân sách và thời gian nào khiến cả hai thoải mái?", "Nếu chưa đi ngay được, hai bạn muốn thay bằng kế hoạch nào?", committed],
  ]),
  ...questionGroup("so-thich-hai-nguoi", [
    [1, "Ba điều nhỏ nào gần như lúc nào cũng làm bạn vui?", "Sở thích – hiểu niềm vui dễ thực hiện", "Điều nào người ấy có thể làm cùng bạn?", "Điều nào bạn chỉ thích tự làm một mình?"],
    [1, "Có món ăn nào bạn rất thích và món nào bạn nhất định không ăn không?", "Sở thích – nhớ khẩu vị của nhau", "Bạn có dị ứng hoặc điều gì cần kiêng không?", "Khi chọn quán, người ấy cần nhớ điều gì về bạn?"],
    [1, "Màu sắc và kiểu quần áo nào làm bạn thấy đúng là mình nhất?", "Sở thích – hiểu gu ăn mặc", "Có kiểu nào bạn không thích dù đang thịnh hành không?", "Bạn có muốn người ấy góp ý khi chọn đồ cho mình không?"],
    [1, "Khi mệt, bạn thích nghe nhạc, xem phim hay ở yên không làm gì?", "Sở thích – hiểu cách nghỉ ngơi", "Thể loại nào giúp bạn dễ chịu nhất?", "Người ấy nên tham gia cùng hay để bạn có không gian riêng?"],
    [1, "Bạn thích mùi hương, loại hoa hoặc món đồ trang trí nào nhất?", "Sở thích – hiểu gu bằng những chi tiết nhỏ", "Có mùi hoặc loại hoa nào bạn không thích không?", "Sở thích này có thể giúp người ấy chọn quà cho bạn thế nào?"],
    [1, "Bạn thích cà phê, trà, đồ ngọt hay món cay theo kiểu nào?", "Sở thích – nhớ lựa chọn ăn uống hằng ngày", "Món nào bạn thường gọi mà không cần suy nghĩ?", "Người ấy đã từng chọn đúng món cho bạn chưa?"],
    [2, "Vào sinh nhật, bạn thích tiệc đông người hay một ngày yên tĩnh với người thân?", "Sở thích – hiểu cách mừng sinh nhật", "Điều gì bạn thật sự mong chờ trong ngày đó?", "Điều gì người ấy không nên tự ý làm vì có thể khiến bạn ngại?"],
    [2, "Bạn có thoải mái khi người ấy thể hiện tình cảm trước mặt người khác không?", "Sở thích – hiểu mức độ công khai tình cảm", "Hành động nào dễ thương với bạn và hành động nào hơi quá?", "Hai bạn muốn giữ những điều gì chỉ cho riêng mình?", established],
    [2, "Bạn thích chụp nhiều ảnh và đăng lên mạng hay giữ kỷ niệm riêng?", "Sở thích – tôn trọng cách lưu giữ kỷ niệm", "Loại ảnh nào cần hỏi bạn trước khi đăng?", "Hai bạn có thể thống nhất nguyên tắc nào về hình ảnh chung?", established],
    [1, "Bạn thấy thoải mái hơn ở nơi đông vui hay chỗ ít người và yên tĩnh?", "Sở thích – hiểu kiểu không gian phù hợp", "Bạn có thể ở nơi mình không thích trong bao lâu thì bắt đầu mệt?", "Khi đi cùng nhau, hai bạn muốn đổi qua lại hai kiểu thế nào?"],
    [2, "Nếu cùng trang trí nhà, bạn thích phong cách tối giản, ấm cúng hay nhiều màu sắc?", "Sở thích – hiểu gu không gian sống", "Món đồ nào bạn nhất định muốn có trong nhà?", "Nếu gu khác nhau, mỗi người có thể có góc riêng thế nào?", committed],
    [2, "Bạn có muốn nuôi thú cưng không và loại nào hợp với cuộc sống của bạn?", "Sở thích – hiểu mong muốn nuôi thú cưng", "Bạn sẵn sàng dành bao nhiêu thời gian và chi phí để chăm?", "Nếu một người thích còn người ấy không thích, hai bạn sẽ quyết định thế nào?"],
    [3, "Bạn có sở thích sưu tầm hoặc thú vui nào khá tốn tiền không?", "Sở thích – hiểu đam mê và giới hạn chi tiêu", "Điều gì làm sở thích đó đáng giá với bạn?", "Mức chi nào cần báo hoặc bàn với người ấy trước?", established],
    [2, "Khi bị bệnh hoặc mệt, bạn thích được chăm kỹ hay được để yên nghỉ?", "Sở thích – hiểu cách chăm nhau", "Việc chăm sóc nào làm bạn dễ chịu nhất?", "Có việc nào người ấy làm vì lo nhưng lại khiến bạn mệt hơn không?", established],
    [1, "Cuối tuần lý tưởng của bạn cần có nghỉ ngơi, gặp bạn bè hay đi đâu đó?", "Sở thích – hiểu cách dùng thời gian rảnh", "Phần nào bạn muốn làm cùng người ấy?", "Hai bạn có thể chia cuối tuần ra sao để cả hai đều vui?"],
    [2, "Có sở thích nào bạn rất muốn người ấy tham gia và sở thích nào bạn muốn giữ riêng không?", "Sở thích – tôn trọng việc chung và việc riêng", "Vì sao bạn muốn chia sẻ hoặc giữ riêng điều đó?", "Người ấy cần ủng hộ sở thích riêng của bạn theo cách nào?", established],
    [2, "Có sở thích nào của bạn đã thay đổi gần đây mà người ấy chưa biết không?", "Sở thích – cập nhật điều mình thích ở hiện tại", "Vì sao sở thích đó thay đổi?", "Người ấy nên bỏ ghi nhớ cũ nào về bạn?"],
    [1, "Mỗi người có thể kể ba điều mình thích và ba điều mình không thích ngay bây giờ không?", "Sở thích – tạo danh sách ngắn để hiểu nhau", "Điều nào trong danh sách làm người ấy bất ngờ nhất?", "Sau bao lâu hai bạn muốn hỏi lại vì sở thích có thể thay đổi?"],
  ]),
];

type DareSeed = [TopicId, Depth, string, 2 | 3 | 4 | 5, boolean?, boolean?, StageId[]?];

const dareSeeds: DareSeed[] = [
  ["cam-xuc-ban-than", 1, "Mỗi người nói một câu bắt đầu bằng: Hôm nay mình đang cảm thấy...", 2],
  ["cam-xuc-ban-than", 2, "Dành 60 giây viết xuống một nhu cầu rồi đọc cho nhau nghe.", 3],
  ["cam-xuc-ban-than", 3, "Nói một điều bạn thường che giấu khi không ổn và cách người kia có thể nhận ra.", 4],
  ["cam-xuc-doi-phuong", 1, "Một người nói trong một phút; người còn lại chỉ nhắc lại điều mình vừa nghe bằng lời của mình.", 3],
  ["cam-xuc-doi-phuong", 2, "Hỏi người kia: Lúc này bạn muốn được nghe, được ôm hay được cùng tìm giải pháp?", 2, true],
  ["cam-xuc-doi-phuong", 3, "Nói lại một lần bạn đã hiểu sai cảm xúc của người kia và xin được sửa cách phản hồi.", 4],
  ["moi-quan-he-hien-tai", 1, "Cùng chọn một từ cho trạng thái mối quan hệ hôm nay và giải thích trong hai phút.", 2],
  ["moi-quan-he-hien-tai", 2, "Mỗi người ghi một điều đang tốt và một điều cần chăm sóc trong mối quan hệ.", 3],
  ["moi-quan-he-hien-tai", 3, "Thống nhất một cuộc hẹn không điện thoại trong bảy ngày tới.", 4],
  ["nguoi-cu-nguoi-moi", 2, "Nói một điều lành mạnh người hiện tại mang đến mà bạn thật sự biết ơn.", 3],
  ["nguoi-cu-nguoi-moi", 3, "Mỗi người hoàn thành câu: Chuyện cũ không phải lỗi của bạn, và mình sẽ cố...", 4, false, true],
  ["nguoi-cu-nguoi-moi", 4, "Viết riêng một ranh giới với người cũ, sau đó chỉ chia sẻ phần bạn thấy an toàn.", 5, false, true],
  ["lich-su-hai-nguoi", 1, "Cùng kể lại một kỷ niệm vui, mỗi người bổ sung một chi tiết người kia quên.", 2],
  ["lich-su-hai-nguoi", 2, "Chọn một bức ảnh cũ và nói điều bạn trân trọng ở giai đoạn đó.", 3, true],
  ["lich-su-hai-nguoi", 3, "Đặt tên cho chương hiện tại của hai người và viết một câu mở đầu cho chương kế tiếp.", 4],
  ["tuong-lai-cam-ket", 1, "Cùng vẽ nhanh một ngày bình thường lý tưởng của hai người trong tương lai.", 3],
  ["tuong-lai-cam-ket", 2, "Chọn một mục tiêu chung trong ba tháng và đặt bước đầu tiên có ngày thực hiện.", 4],
  ["tuong-lai-cam-ket", 3, "Mỗi người nói một ước mơ cá nhân muốn người kia bảo vệ khi đi cùng nhau.", 4],
  ["gia-dinh-hai-ben", 1, "Mỗi người kể một truyền thống gia đình mình muốn giữ và một điều muốn làm khác.", 3],
  ["gia-dinh-hai-ben", 2, "Cùng viết một nguyên tắc bảo vệ chuyện riêng của hai người trước gia đình.", 4],
  ["gia-dinh-hai-ben", 3, "Lên một hành động nhỏ để thể hiện sự quan tâm công bằng với hai bên gia đình.", 3],
  ["cong-viec-muc-tieu", 1, "Mỗi người trình bày mục tiêu quan trọng nhất trong 90 giây; người kia không ngắt lời.", 3],
  ["cong-viec-muc-tieu", 2, "Chọn một việc vô hình trong đời sống và chia lại trách nhiệm cho tuần tới.", 4],
  ["cong-viec-muc-tieu", 3, "Mở lịch và giữ một khoảng thời gian cụ thể cho mục tiêu của mỗi người.", 4],
  ["so-thich-doi-song", 1, "Mở một bài hát bạn thích và nói vì sao muốn người kia nghe nó.", 2],
  ["so-thich-doi-song", 1, "Đề xuất một buổi hẹn miễn phí hoặc ít tốn kém có thể làm trong tuần này.", 2],
  ["so-thich-doi-song", 2, "Đổi vai chọn hoạt động: người ít được chọn hơn quyết định niềm vui chung tiếp theo.", 3],
  ["du-lich-trai-nghiem", 1, "Mỗi người chọn một điểm đến; cùng tìm một nơi giao nhau giữa hai mong muốn.", 3],
  ["du-lich-trai-nghiem", 2, "Lập ngân sách ba dòng cho một chuyến đi nhỏ: di chuyển, ăn ở và trải nghiệm.", 4],
  ["du-lich-trai-nghiem", 2, "Chọn một trải nghiệm gần nhà và ấn định ngày cùng thực hiện.", 3],
  ["than-mat-chuyen-ay", 2, "Mỗi người nói một hình thức âu yếm không dẫn đến chuyện ấy mà mình thích.", 3, true, true, established],
  ["than-mat-chuyen-ay", 3, "Thống nhất một câu hỏi kiểm tra đồng thuận và một tín hiệu dừng rõ ràng.", 4, true, true, established],
  ["than-mat-chuyen-ay", 2, "Nếu cả hai đồng ý, nắm tay hoặc ôm trong 20 giây mà không cần nói gì.", 3, true, true, established],
  ["kho-khan-han-gan", 2, "Thực hành một phút lắng nghe không phản bác về điều đang làm người kia mệt.", 4],
  ["kho-khan-han-gan", 3, "Mỗi người nhận một phần trách nhiệm trong mâu thuẫn gần đây mà không thêm chữ nhưng.", 5, false, true, repair],
  ["kho-khan-han-gan", 2, "Chọn một hành động sửa chữa nhỏ và đặt thời điểm kiểm tra lại trong bảy ngày.", 4, false, false, repair],
];

export const dares: Dare[] = dareSeeds.map(([topic, depth, prompt, points, consentRequired = false, sensitive = false, availableStages = allStages], index) => ({
  id: `dare-${String(index + 1).padStart(3, "0")}`,
  kind: "dare",
  topic,
  depth,
  stages: availableStages,
  prompt,
  points,
  consentRequired,
  sensitive,
}));

export const penalties: Penalty[] = [
  { id: "penalty-001", prompt: "Nói ba điều cụ thể bạn trân trọng ở người kia." },
  { id: "penalty-002", prompt: "Kể một kỷ niệm vui của hai người trong một phút." },
  { id: "penalty-003", prompt: "Đề xuất một buổi hẹn miễn phí hoặc ít tốn kém." },
  { id: "penalty-004", prompt: "Dành một phút nghe người kia nói mà không ngắt lời." },
  { id: "penalty-005", prompt: "Nói một mong muốn bằng câu: Mình mong chúng ta..." },
  { id: "penalty-006", prompt: "Cùng hít thở chậm năm nhịp trước khi chơi tiếp." },
  { id: "penalty-007", prompt: "Gửi cho người kia một lời cảm ơn thật cụ thể." },
  { id: "penalty-008", prompt: "Để người kia chọn bài hát tiếp theo và nghe trọn bài." },
  { id: "penalty-009", prompt: "Nhường quyền chọn chủ đề cho người kia ở lượt kế tiếp." },
  { id: "penalty-010", prompt: "Nói một điểm tốt người kia đã cải thiện gần đây." },
  { id: "penalty-011", prompt: "Kể một điều nhỏ hôm nay làm bạn thấy dễ chịu." },
  { id: "penalty-012", prompt: "Đặt một lịch nhắc cho hành động tốt hai người vừa hứa." },
  { id: "penalty-013", prompt: "Nói lại điều bạn vừa nghe được trước khi đưa ý kiến của mình." },
  { id: "penalty-014", prompt: "Để người kia được đổi câu hỏi kế tiếp mà không cần giải thích." },
  { id: "penalty-015", prompt: "Tạo một biệt danh vui cho đội của hai người trong ván này." },
  { id: "penalty-016", prompt: "Mỗi người nói một điều mình muốn giữ nguyên trong mối quan hệ." },
  { id: "penalty-017", prompt: "Cùng chọn một việc tử tế nhỏ sẽ làm cho nhau ngày mai." },
  { id: "penalty-018", prompt: "Dành 30 giây im lặng để cảm nhận trước khi mở thẻ mới." },
];
