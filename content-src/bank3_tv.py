# Ngân hàng câu hỏi gốc Tiếng Việt lớp 3 (Kết nối tri thức với cuộc sống).
# Mỗi chủ điểm có 1 bài đọc do Góc học của bé tự viết (không chép từ sách) kèm câu hỏi đọc hiểu,
# và câu hỏi luyện từ và câu, chính tả bám theo nội dung chủ điểm.
# Mức 1: nhận biết thông tin trong bài; mức 2: hiểu, kết nối; mức 3: vận dụng, nêu ý kiến.
P = {}   # bài đọc: mã bài (chủ đề + a/b/...) -> {title, text}; một chủ đề có thể có nhiều bài
T = []
CUR = {}  # bài đọc vừa khai báo của mỗi chủ đề; câu read=True gắn vào bài này
def passage(topic, title, text):
    pid = topic + 'abcdefgh'[sum(1 for k in P if k[:-1] == topic)]
    P[pid] = dict(title=title, text=text); CUR[topic] = pid
def q(topic, lv, text, ans, opts, steps, read=False, skill=None):
    T.append(dict(topic=topic, lv=lv, q=text, a=ans, opts=opts, steps=steps, read=read, skill=skill, pid=CUR.get(topic) if read else None))

# ---------- tv1: Những trải nghiệm thú vị
passage('tv1','Buổi sáng trên cánh đồng',
'Hè này, Nam về quê ngoại. Sáng sớm, ông dắt Nam ra đồng thả diều. Sương còn đọng trên những ngọn lúa xanh mướt. Ông buộc dây thật chắc rồi bảo Nam chạy ngược chiều gió. Chiếc diều đỏ chao đi chao lại, rồi bỗng vút lên cao. Nam reo lên sung sướng. Ông cười hiền: "Muốn diều bay cao thì phải kiên nhẫn, cháu ạ." Trên đường về, Nam thấy đàn cò trắng bay qua cánh đồng. Cậu thầm nghĩ: mùa hè ở quê thật nhiều điều thú vị.')
q('tv1',1,'Nam về quê ai trong dịp hè?','quê ngoại',['quê ngoại','quê nội','nhà cô','nhà bạn'],['Đọc câu đầu: "Hè này, Nam về quê ngoại."'],True)
q('tv1',1,'Ông dắt Nam ra đồng để làm gì?','thả diều',['thả diều','cắt lúa','bắt cá','xem cò'],['Tìm câu: "ông dắt Nam ra đồng thả diều".'],True)
q('tv1',2,'Ông dặn Nam phải làm gì để diều bay lên?','chạy ngược chiều gió',['chạy ngược chiều gió','đứng yên một chỗ','thả dây thật nhanh','chạy xuôi chiều gió'],['Đọc câu: "bảo Nam chạy ngược chiều gió".'],True)
q('tv1',2,'Lời ông "Muốn diều bay cao thì phải kiên nhẫn" muốn nhắn Nam điều gì?','làm việc gì cũng cần bền bỉ, không nản',['làm việc gì cũng cần bền bỉ, không nản','diều đỏ bay cao hơn diều xanh','chỉ nên thả diều vào buổi sáng','không nên chơi thả diều'],['Kiên nhẫn là bình tĩnh, làm đi làm lại không bỏ cuộc.','Ông khuyên Nam làm việc gì cũng cần bền bỉ.'],True)
q('tv1',3,'Vì sao Nam thấy mùa hè ở quê "thật nhiều điều thú vị"?','vì được thả diều cùng ông và ngắm cảnh đồng quê',['vì được thả diều cùng ông và ngắm cảnh đồng quê','vì không phải đi học','vì được xem ti vi cả ngày','vì quê có nhiều nhà cao tầng'],['Nhớ lại các việc Nam làm: thả diều với ông, ngắm lúa, ngắm cò.','Những trải nghiệm đó làm Nam thấy thú vị.'],True)
q('tv1',1,'Từ nào là từ chỉ hoạt động?','chạy',['chạy','xanh mướt','cánh đồng','chiếc diều'],['Từ chỉ hoạt động cho biết người, vật đang làm gì: chạy.','"xanh mướt" chỉ đặc điểm; "cánh đồng", "chiếc diều" chỉ sự vật.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')
q('tv1',2,'Từ "xanh mướt" trong câu "Sương còn đọng trên những ngọn lúa xanh mướt." là từ chỉ gì?','đặc điểm',['đặc điểm','sự vật','hoạt động'],['"xanh mướt" cho biết ngọn lúa như thế nào, nên là từ chỉ đặc điểm.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')
q('tv1',2,'Câu "Chiếc diều đỏ vút lên cao." thuộc kiểu câu nào?','câu nêu hoạt động',['câu nêu hoạt động','câu giới thiệu','câu nêu đặc điểm'],['Câu trả lời cho câu hỏi "Chiếc diều đỏ làm gì?" nên là câu nêu hoạt động.'],skill='Kiểu câu')
q('tv1',2,'Chọn từ đúng chính tả:','sương sớm',['sương sớm','xương sớm','sương xớm','xương xớm'],['"sương" (hơi nước đọng lại) viết s; "sớm" viết s.'],skill='Chính tả')

# ---------- tv2: Cổng trường rộng mở
passage('tv2','Góc đọc sách của lớp em',
'Đầu năm học, cô giáo cùng cả lớp làm một góc đọc sách ở cuối phòng. Mỗi bạn mang đến một cuốn sách mình yêu thích. Hà góp cuốn truyện cổ tích, Minh góp cuốn sách về các loài cá. Cô dặn: "Các em đọc xong nhớ đặt sách về đúng chỗ và giữ sách sạch sẽ nhé." Giờ ra chơi, góc đọc sách lúc nào cũng đông vui. Có bạn đọc chăm chú, có bạn kể lại câu chuyện cho các bạn khác nghe. Từ ngày có góc đọc sách, lớp em ai cũng thích đọc hơn.')
q('tv2',1,'Góc đọc sách được làm ở đâu?','cuối phòng học',['cuối phòng học','sân trường','thư viện trường','nhà Minh'],['Đọc câu đầu: "làm một góc đọc sách ở cuối phòng".'],True)
q('tv2',1,'Minh góp cuốn sách gì?','sách về các loài cá',['sách về các loài cá','truyện cổ tích','truyện tranh','sách tập tô'],['Tìm câu: "Minh góp cuốn sách về các loài cá".'],True)
q('tv2',2,'Cô giáo dặn các bạn điều gì?','đặt sách về đúng chỗ và giữ sách sạch sẽ',['đặt sách về đúng chỗ và giữ sách sạch sẽ','mang sách về nhà đọc','chỉ đọc trong giờ học','mỗi ngày mua một cuốn sách'],['Đọc lời cô trong dấu ngoặc kép.'],True)
q('tv2',2,'Giờ ra chơi, các bạn làm gì ở góc đọc sách?','đọc sách và kể chuyện cho nhau nghe',['đọc sách và kể chuyện cho nhau nghe','chơi đá cầu','ăn quà','ngủ trưa'],['Tìm câu: "có bạn đọc chăm chú, có bạn kể lại câu chuyện".'],True)
q('tv2',3,'Theo em, góc đọc sách mang lại điều gì cho lớp?','giúp các bạn thích đọc sách hơn',['giúp các bạn thích đọc sách hơn','làm phòng học chật hơn','làm các bạn hay cãi nhau','giúp lớp được nghỉ học'],['Câu cuối bài cho biết: "lớp em ai cũng thích đọc hơn".'],True)
q('tv2',1,'Trong câu "Cô dặn: Các em nhớ giữ sách sạch sẽ nhé.", dấu hai chấm dùng để làm gì?','báo hiệu lời nói của nhân vật',['báo hiệu lời nói của nhân vật','kết thúc câu','ngăn cách các từ cùng loại'],['Sau dấu hai chấm là lời cô giáo nói.','Dấu hai chấm báo hiệu lời nói của nhân vật.'],skill='Dấu câu')
q('tv2',2,'Câu nào là câu giới thiệu?','Hà là bạn thân của em.',['Hà là bạn thân của em.','Hà đọc truyện cổ tích.','Hà rất chăm chỉ.'],['Câu giới thiệu trả lời câu hỏi "Ai là gì?".','"Hà là bạn thân của em." giới thiệu Hà là ai.'],skill='Kiểu câu')
q('tv2',2,'Từ nào có nghĩa giống với từ "chăm chỉ"?','siêng năng',['siêng năng','lười biếng','vui vẻ','sạch sẽ'],['"chăm chỉ" là chịu khó làm việc, học tập.','Từ có nghĩa giống là "siêng năng".'],skill='Từ đồng nghĩa, trái nghĩa')
q('tv2',2,'Chọn tiếng đúng điền vào chỗ trống: "Cả lớp ... ngồi nghe cô giảng bài."','trật tự',['trật tự','chật tự','trật từ','chật từ'],['"trật tự" nghĩa là ngăn nắp, giữ yên lặng; viết tr.'],skill='Chính tả')

# ---------- tv3: Mái nhà yêu thương
passage('tv3','Chiếc khăn len của bà',
'Mùa đông năm nay, bà ngồi bên cửa sổ đan cho Mai một chiếc khăn len màu đỏ. Mắt bà đã kém nên bà phải đan thật chậm. Tối nào Mai cũng ngồi cạnh, cuộn len giúp bà. Đến sáng thứ Hai, chiếc khăn đã xong. Bà quàng khăn cho Mai và dặn: "Trời rét, cháu nhớ giữ ấm cổ nhé." Mai ôm bà thật chặt. Chiếc khăn mềm và ấm, như có cả tình thương của bà ở trong đó.')
q('tv3',1,'Bà đan cho Mai cái gì?','chiếc khăn len màu đỏ',['chiếc khăn len màu đỏ','chiếc áo len màu xanh','đôi tất len','chiếc mũ len'],['Đọc câu đầu của bài.'],True)
q('tv3',2,'Vì sao bà phải đan thật chậm?','vì mắt bà đã kém',['vì mắt bà đã kém','vì bà bận nấu cơm','vì thiếu len','vì trời tối'],['Tìm câu: "Mắt bà đã kém nên bà phải đan thật chậm."'],True)
q('tv3',2,'Mai đã giúp bà việc gì?','cuộn len giúp bà',['cuộn len giúp bà','đan khăn thay bà','đi chợ mua len','quét nhà'],['Tìm câu: "Mai cũng ngồi cạnh, cuộn len giúp bà".'],True)
q('tv3',3,'Câu "như có cả tình thương của bà ở trong đó" cho em biết điều gì?','chiếc khăn chứa đựng tình yêu bà dành cho Mai',['chiếc khăn chứa đựng tình yêu bà dành cho Mai','chiếc khăn rất đắt tiền','bà không thích đan khăn','Mai không thích chiếc khăn'],['Bà đan khăn rất lâu, rất chậm vì thương cháu.','Nên chiếc khăn như chứa cả tình thương của bà.'],True)
q('tv3',3,'Việc Mai ôm bà thật chặt thể hiện điều gì?','Mai yêu thương và biết ơn bà',['Mai yêu thương và biết ơn bà','Mai bị lạnh','Mai muốn đi chơi','Mai đang buồn'],['Ôm chặt người thân sau khi nhận quà là cách bày tỏ yêu thương, cảm ơn.'],True)
q('tv3',1,'Từ nào chỉ người trong gia đình?','ông bà',['ông bà','cô giáo','bác sĩ','bạn học'],['Ông bà là người trong gia đình.'],skill='Từ ngữ về gia đình')
q('tv3',2,'Câu "Chiếc khăn mềm và ấm." trả lời cho câu hỏi nào?','Chiếc khăn thế nào?',['Chiếc khăn thế nào?','Chiếc khăn là gì?','Chiếc khăn làm gì?'],['"mềm và ấm" nói về đặc điểm của chiếc khăn.','Câu trả lời cho câu hỏi "thế nào?".'],skill='Kiểu câu')
q('tv3',2,'Từ nào trái nghĩa với từ "ấm"?','lạnh',['lạnh','nóng','mềm','đẹp'],['"ấm" trái nghĩa với "lạnh".'],skill='Từ đồng nghĩa, trái nghĩa')
q('tv3',2,'Chọn từ viết đúng chính tả:','giữ ấm',['giữ ấm','dữ ấm','rữ ấm','giử ấm'],['"giữ" (giữ gìn) viết gi, dấu ngã.'],skill='Chính tả')

# ---------- tv4: Cộng đồng gắn bó
passage('tv4','Con đường sạch đẹp',
'Sáng Chủ nhật, cả xóm cùng nhau dọn dẹp con đường làng. Người lớn nhổ cỏ, khơi rãnh nước. Các bạn nhỏ nhặt rác bỏ vào bao. Bác tổ trưởng còn mang cây giống đến để mọi người trồng dọc hai bên đường. Đến trưa, con đường đã sạch bong, những hàng cây non đứng thẳng tắp. Ai cũng mệt nhưng rất vui. Bà Tư nói: "Xóm mình đoàn kết thì việc gì cũng làm được."')
q('tv4',1,'Cả xóm dọn dẹp con đường vào lúc nào?','sáng Chủ nhật',['sáng Chủ nhật','chiều thứ Bảy','tối thứ Sáu','sáng thứ Hai'],['Đọc câu đầu của bài.'],True)
q('tv4',1,'Các bạn nhỏ làm việc gì?','nhặt rác bỏ vào bao',['nhặt rác bỏ vào bao','nhổ cỏ','khơi rãnh nước','xây nhà'],['Tìm câu: "Các bạn nhỏ nhặt rác bỏ vào bao."'],True)
q('tv4',2,'Bác tổ trưởng mang gì đến?','cây giống',['cây giống','bánh kẹo','xẻng và cuốc','sơn tường'],['Tìm câu có "Bác tổ trưởng".'],True)
q('tv4',2,'Sau buổi làm việc, con đường thay đổi thế nào?','sạch bong, có hàng cây non hai bên',['sạch bong, có hàng cây non hai bên','đầy rác hơn','bị ngập nước','vẫn như cũ'],['Đọc câu: "con đường đã sạch bong, những hàng cây non đứng thẳng tắp".'],True)
q('tv4',3,'Câu nói của bà Tư khuyên mọi người điều gì?','cùng nhau đoàn kết thì làm được mọi việc',['cùng nhau đoàn kết thì làm được mọi việc','mỗi người nên làm việc một mình','không cần giữ đường sạch','chỉ người lớn mới làm được việc'],['"Đoàn kết" là cùng chung sức.','Bà Tư khuyên cả xóm cùng chung sức.'],True)
q('tv4',1,'Từ nào là từ chỉ sự vật?','con đường',['con đường','nhặt','sạch bong','vui'],['Từ chỉ sự vật là tên gọi của người, đồ vật, cây cối, con vật…: con đường.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')
q('tv4',2,'Câu "Người lớn nhổ cỏ, khơi rãnh nước." có mấy từ chỉ hoạt động?','2',['2','1','3','4'],['Các từ chỉ hoạt động: nhổ, khơi.','Có 2 từ.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')
q('tv4',2,'Dấu phẩy trong câu "Người lớn nhổ cỏ, khơi rãnh nước." dùng để làm gì?','ngăn cách các hoạt động',['ngăn cách các hoạt động','báo hiệu lời nói','kết thúc câu'],['Dấu phẩy ngăn cách hai hoạt động "nhổ cỏ" và "khơi rãnh nước".'],skill='Dấu câu')
q('tv4',2,'Từ nào cùng nghĩa với "đoàn kết"?','đồng lòng',['đồng lòng','chia rẽ','tranh giành','lười biếng'],['Đoàn kết là cùng một lòng: đồng lòng.'],skill='Từ đồng nghĩa, trái nghĩa')

# ---------- tv5: Những sắc màu thiên nhiên
passage('tv5','Cơn mưa đầu hạ',
'Buổi chiều, bầu trời bỗng tối sầm lại. Gió thổi ào ào làm những chiếc lá bàng xoay tít. Rồi mưa rơi lộp độp trên mái tôn, mỗi lúc một to hơn. Cây cối như được tắm mát, lá xanh bóng lên. Mưa tạnh, ông mặt trời lại ló ra sau đám mây. Trên bầu trời hiện lên một chiếc cầu vồng bảy sắc rực rỡ. Bé Na chạy ra hiên, reo lên: "Cầu vồng đẹp quá!"')
q('tv5',1,'Trước khi mưa, bầu trời thế nào?','tối sầm lại',['tối sầm lại','trong xanh','đầy nắng','có cầu vồng'],['Đọc câu đầu: "bầu trời bỗng tối sầm lại".'],True)
q('tv5',1,'Tiếng mưa rơi trên mái tôn được tả bằng từ nào?','lộp độp',['lộp độp','ào ào','xoay tít','rực rỡ'],['Tìm câu: "mưa rơi lộp độp trên mái tôn".'],True)
q('tv5',2,'Sau cơn mưa, cây cối thế nào?','lá xanh bóng lên như được tắm mát',['lá xanh bóng lên như được tắm mát','héo úa','bị đổ gãy hết','rụng hết lá'],['Tìm câu: "Cây cối như được tắm mát, lá xanh bóng lên."'],True)
q('tv5',2,'Khi mưa tạnh, trên bầu trời xuất hiện gì?','cầu vồng bảy sắc',['cầu vồng bảy sắc','sao băng','mặt trăng','đàn chim'],['Tìm câu có "cầu vồng".'],True)
q('tv5',3,'Câu "Cây cối như được tắm mát" dùng biện pháp gì?','so sánh',['so sánh','hỏi đáp','liệt kê'],['Từ "như" nối cây cối với việc được tắm mát.','Đây là cách so sánh, giúp câu văn sinh động.'],True,skill='Biện pháp so sánh')
q('tv5',1,'Từ nào chỉ đặc điểm?','rực rỡ',['rực rỡ','cầu vồng','chạy','mái tôn'],['"rực rỡ" cho biết cầu vồng như thế nào: từ chỉ đặc điểm.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')
q('tv5',2,'Câu "Cầu vồng đẹp quá!" là kiểu câu gì?','câu cảm',['câu cảm','câu hỏi','câu kể','câu khiến'],['Câu bộc lộ cảm xúc, có dấu chấm than và từ "quá": câu cảm.'],skill='Kiểu câu')
q('tv5',2,'Tìm hình ảnh so sánh trong câu "Mặt trời tròn như quả bóng đỏ."','mặt trời – quả bóng đỏ',['mặt trời – quả bóng đỏ','mặt trời – tròn','quả bóng – đỏ'],['Sự vật được so sánh: mặt trời. Sự vật dùng để so sánh: quả bóng đỏ. Từ so sánh: như.'],skill='Biện pháp so sánh')
q('tv5',2,'Chọn từ viết đúng chính tả:','rực rỡ',['rực rỡ','dực dỡ','giực giỡ','rực rở'],['"rực rỡ" viết r ở cả hai tiếng, "rỡ" mang dấu ngã.'],skill='Chính tả')

# ---------- tv6: Bài học từ cuộc sống
passage('tv6','Cậu bé và cây táo',
'Tí có một cây táo nhỏ trước sân. Ngày nào cậu cũng muốn cây ra quả ngay. Cậu tưới thật nhiều nước, có hôm còn lay cây cho nhanh lớn. Cây táo bắt đầu héo lá. Bố bảo: "Cây cũng như người, cần được chăm sóc vừa đủ và cần thời gian để lớn." Từ đó, Tí tưới cây mỗi sáng, nhổ cỏ quanh gốc và kiên nhẫn chờ đợi. Mùa xuân năm sau, cây táo trổ đầy hoa trắng. Tí hiểu rằng việc gì cũng cần làm đúng cách và biết chờ đợi.')
q('tv6',1,'Cây táo của Tí trồng ở đâu?','trước sân',['trước sân','sau vườn','trên đồi','ngoài ruộng'],['Đọc câu đầu của bài.'],True)
q('tv6',2,'Vì sao cây táo bị héo lá?','vì Tí tưới quá nhiều nước và lay cây',['vì Tí tưới quá nhiều nước và lay cây','vì trời quá lạnh','vì sâu ăn lá','vì không ai tưới nước'],['Tí muốn cây lớn nhanh nên tưới quá nhiều và lay cây.','Vì thế cây bị héo lá.'],True)
q('tv6',2,'Bố khuyên Tí điều gì?','chăm cây vừa đủ và cho cây thời gian để lớn',['chăm cây vừa đủ và cho cây thời gian để lớn','chặt cây đi','tưới nhiều nước hơn nữa','mua cây táo khác'],['Đọc lời bố trong dấu ngoặc kép.'],True)
q('tv6',2,'Sau lời khuyên của bố, Tí đã làm gì?','tưới cây mỗi sáng, nhổ cỏ và kiên nhẫn chờ',['tưới cây mỗi sáng, nhổ cỏ và kiên nhẫn chờ','không chăm cây nữa','lay cây mạnh hơn','hái lá táo'],['Tìm câu bắt đầu bằng "Từ đó, Tí...".'],True)
q('tv6',3,'Câu chuyện muốn nói với em điều gì?','làm việc gì cũng cần đúng cách và biết kiên nhẫn',['làm việc gì cũng cần đúng cách và biết kiên nhẫn','cây táo chỉ ra hoa vào mùa đông','không nên trồng cây','càng tưới nhiều nước cây càng tốt'],['Đọc câu cuối: "việc gì cũng cần làm đúng cách và biết chờ đợi".'],True)
q('tv6',2,'Câu nào là câu khiến?','Con hãy tưới cây mỗi sáng nhé!',['Con hãy tưới cây mỗi sáng nhé!','Cây táo trổ đầy hoa trắng.','Cây táo có ra quả không?'],['Câu khiến dùng để đề nghị, yêu cầu; thường có "hãy", "nhé".'],skill='Kiểu câu')
q('tv6',2,'Câu "Cây táo bắt đầu héo lá." trả lời câu hỏi nào?','Cây táo thế nào?',['Cây táo thế nào?','Cây táo là gì?','Ai trồng cây táo?'],['"héo lá" nói về đặc điểm, trạng thái của cây táo: câu hỏi "thế nào?".'],skill='Kiểu câu')
q('tv6',2,'Từ nào trái nghĩa với "kiên nhẫn"?','nóng vội',['nóng vội','bền bỉ','chăm chỉ','cẩn thận'],['Kiên nhẫn là bình tĩnh chờ đợi; trái nghĩa là nóng vội.'],skill='Từ đồng nghĩa, trái nghĩa')
q('tv6',2,'Chọn từ viết đúng chính tả:','kiên nhẫn',['kiên nhẫn','kiên nhẩn','kiêng nhẫn','kiên nhẩng'],['"nhẫn" mang dấu ngã.'],skill='Chính tả')

# ---------- tv7: Đất nước ngàn năm
passage('tv7','Thăm Văn Miếu',
'Cuối tuần, bố đưa Lan đến thăm Văn Miếu – Quốc Tử Giám ở Hà Nội. Cổng Văn Miếu cổ kính, rêu phủ xanh trên mái ngói. Bố kể đây là trường đại học đầu tiên của nước ta. Hai bên sân là những tấm bia đá khắc tên những người đỗ đạt ngày xưa. Lan chăm chú nghe bố kể về những người học trò chăm học, giỏi giang. Lúc ra về, Lan tự nhủ sẽ học thật giỏi để sau này góp sức xây dựng đất nước.')
q('tv7',1,'Bố đưa Lan đi thăm nơi nào?','Văn Miếu – Quốc Tử Giám',['Văn Miếu – Quốc Tử Giám','Hồ Gươm','Lăng Bác','Chùa Một Cột'],['Đọc câu đầu của bài.'],True)
q('tv7',2,'Theo lời bố, Văn Miếu – Quốc Tử Giám là gì?','trường đại học đầu tiên của nước ta',['trường đại học đầu tiên của nước ta','một khu vui chơi','một ngôi chợ cổ','một công viên'],['Tìm câu: "đây là trường đại học đầu tiên của nước ta".'],True)
q('tv7',1,'Trên các tấm bia đá có khắc gì?','tên những người đỗ đạt ngày xưa',['tên những người đỗ đạt ngày xưa','tranh vẽ con vật','bản đồ Hà Nội','tên các bạn học sinh'],['Tìm câu có "bia đá".'],True)
q('tv7',2,'Từ "cổ kính" trong bài tả điều gì?','cổng Văn Miếu lâu đời, trang nghiêm',['cổng Văn Miếu lâu đời, trang nghiêm','cổng Văn Miếu mới xây','cổng Văn Miếu rất nhỏ','cổng Văn Miếu đã bị phá'],['"Cổ kính" là lâu đời và trang nghiêm.'],True)
q('tv7',3,'Sau chuyến đi, Lan tự nhủ điều gì?','học thật giỏi để góp sức xây dựng đất nước',['học thật giỏi để góp sức xây dựng đất nước','không bao giờ quay lại','chỉ thích đi chơi','làm bia đá'],['Đọc câu cuối của bài.'],True)
q('tv7',2,'Tên riêng nào viết đúng?','Hà Nội',['Hà Nội','hà nội','Hà nội','hà Nội'],['Tên địa danh viết hoa chữ cái đầu của mỗi tiếng: Hà Nội.'],skill='Viết hoa tên riêng')
q('tv7',2,'Từ nào cùng nghĩa với "đất nước"?','Tổ quốc',['Tổ quốc','làng xóm','trường học','gia đình'],['"Đất nước" cùng nghĩa với "Tổ quốc", "non sông".'],skill='Từ đồng nghĩa, trái nghĩa')
q('tv7',2,'Câu "Văn Miếu là trường đại học đầu tiên của nước ta." là câu gì?','câu giới thiệu',['câu giới thiệu','câu nêu hoạt động','câu nêu đặc điểm'],['Câu trả lời cho câu hỏi "Văn Miếu là gì?": câu giới thiệu.'],skill='Kiểu câu')
q('tv7',2,'Chọn từ viết đúng chính tả:','xây dựng',['xây dựng','sây dựng','xây dựnh','sây rựng'],['"xây" viết x; "dựng" viết d.'],skill='Chính tả')

# ---------- tv8: Trái Đất của chúng mình
passage('tv8','Những chai nhựa biết nói',
'Lớp 3B tổ chức ngày hội tái chế. Các bạn mang đến trường những chai nhựa, hộp giấy đã dùng. Tổ Một biến chai nhựa thành những chậu cây nhỏ xinh. Tổ Hai dùng hộp giấy làm thành ngôi nhà đồ chơi. Cô giáo nói: "Mỗi chai nhựa vứt bừa bãi có thể nằm trong đất hàng trăm năm. Khi tái chế, chúng ta vừa giữ môi trường sạch, vừa có thêm đồ dùng." Cả lớp hứa sẽ phân loại rác ở nhà và ở trường.')
q('tv8',1,'Lớp 3B tổ chức ngày hội gì?','ngày hội tái chế',['ngày hội tái chế','ngày hội thể thao','ngày hội đọc sách','ngày hội ẩm thực'],['Đọc câu đầu của bài.'],True)
q('tv8',1,'Tổ Một biến chai nhựa thành gì?','chậu cây nhỏ',['chậu cây nhỏ','ngôi nhà đồ chơi','ô tô đồ chơi','bút chì'],['Tìm câu có "Tổ Một".'],True)
q('tv8',2,'Theo cô giáo, chai nhựa vứt bừa bãi có hại gì?','có thể nằm trong đất hàng trăm năm',['có thể nằm trong đất hàng trăm năm','làm cây lớn nhanh hơn','tự tan sau một ngày','làm nước sạch hơn'],['Đọc lời cô giáo.'],True)
q('tv8',2,'Tái chế mang lại những lợi ích gì?','giữ môi trường sạch và có thêm đồ dùng',['giữ môi trường sạch và có thêm đồ dùng','làm lớp học bẩn hơn','tốn nhiều tiền hơn','không có lợi ích gì'],['Cô giáo nêu hai lợi ích: giữ môi trường sạch, có thêm đồ dùng.'],True)
q('tv8',3,'Em có thể làm gì để giúp bảo vệ Trái Đất giống các bạn lớp 3B?','phân loại rác và tái chế đồ đã dùng',['phân loại rác và tái chế đồ đã dùng','vứt chai nhựa xuống sông','dùng thật nhiều túi ni lông','bỏ rác bừa bãi'],['Các bạn hứa phân loại rác ở nhà và ở trường.','Đó là việc làm nhỏ giúp bảo vệ Trái Đất.'],True)
q('tv8',2,'Câu nào là câu nêu hoạt động?','Tổ Hai làm ngôi nhà đồ chơi.',['Tổ Hai làm ngôi nhà đồ chơi.','Chậu cây rất xinh.','Đây là lớp 3B.'],['Câu nêu hoạt động trả lời câu hỏi "làm gì?".'],skill='Kiểu câu')
q('tv8',2,'Từ nào trái nghĩa với "sạch"?','bẩn',['bẩn','trong','mới','đẹp'],['"sạch" trái nghĩa với "bẩn".'],skill='Từ đồng nghĩa, trái nghĩa')
q('tv8',2,'Dấu ngoặc kép trong bài dùng để làm gì?','đánh dấu lời nói của cô giáo',['đánh dấu lời nói của cô giáo','kết thúc câu hỏi','ngăn cách các từ'],['Lời cô giáo được đặt trong dấu ngoặc kép.'],skill='Dấu câu')
q('tv8',2,'Chọn từ viết đúng chính tả:','tái chế',['tái chế','tái trế','tái chể','tấy chế'],['"chế" viết ch, dấu sắc.'],skill='Chính tả')

# ==================== Đợt 2: bài đọc thứ hai mỗi chủ điểm, thêm câu mức 3 ====================
SK_ASK='Đặt câu hỏi cho bộ phận câu'
# ---------- tv1
passage('tv1','Lần đầu đi biển',
'Kì nghỉ hè, cả nhà Hoa đi biển. Vừa xuống xe, Hoa đã nghe tiếng sóng rì rào. Biển rộng mênh mông, nước xanh như ngọc. Bố dạy Hoa xây lâu đài cát. Lâu đài vừa xong thì một con sóng tràn lên xoá mất một góc. Hoa hơi buồn, nhưng bố cười: "Mình xây lại, lần này đắp tường dày hơn nhé!" Hai bố con xây lại, lâu đài đứng vững đến tận chiều. Tối về, Hoa ghi vào sổ tay: "Hôm nay con học được cách không bỏ cuộc."')
q('tv1',1,'Cả nhà Hoa đi đâu vào kì nghỉ hè?','đi biển',['đi biển','lên núi','về quê','đi sở thú'],['Đọc câu đầu của bài.'],True)
q('tv1',1,'Nước biển được tả như thế nào?','xanh như ngọc',['xanh như ngọc','đục ngầu','đỏ như lửa','trắng như sữa'],['Tìm câu: "nước xanh như ngọc".'],True)
q('tv1',2,'Chuyện gì xảy ra với lâu đài cát đầu tiên?','bị sóng xoá mất một góc',['bị sóng xoá mất một góc','bị bạn giẫm lên','bị gió thổi bay','đứng vững đến tối'],['Tìm câu: "một con sóng tràn lên xoá mất một góc".'],True)
q('tv1',3,'Bố đã giúp Hoa vượt qua nỗi buồn bằng cách nào?','động viên Hoa xây lại và làm tường dày hơn',['động viên Hoa xây lại và làm tường dày hơn','mắng Hoa vì xây không đẹp','đưa Hoa về nhà ngay','mua cho Hoa đồ chơi mới'],['Đọc lời bố: "Mình xây lại, lần này đắp tường dày hơn nhé!"','Bố động viên và chỉ cách làm tốt hơn.'],True)
q('tv1',3,'Điều Hoa ghi vào sổ tay cho thấy Hoa đã học được gì?','gặp khó khăn thì không bỏ cuộc',['gặp khó khăn thì không bỏ cuộc','không nên đi biển','xây lâu đài cát rất dễ','chỉ nên chơi một mình'],['Hoa viết: "con học được cách không bỏ cuộc".'],True)
q('tv1',3,'Đặt câu hỏi cho bộ phận in hoa: "HAI BỐ CON xây lại lâu đài cát."','Ai xây lại lâu đài cát?',['Ai xây lại lâu đài cát?','Hai bố con làm gì?','Lâu đài cát thế nào?','Khi nào hai bố con xây lâu đài?'],['Bộ phận "hai bố con" chỉ người làm việc.','Hỏi về người thì dùng "Ai?".'],skill=SK_ASK)
q('tv1',3,'Câu nào có hình ảnh so sánh?','Biển xanh như ngọc.',['Biển xanh như ngọc.','Biển rất rộng.','Hoa xây lâu đài.','Sóng tràn lên bờ.'],['Câu so sánh có hai sự vật và từ so sánh "như".','"Biển xanh như ngọc." so sánh biển với ngọc.'],skill='Biện pháp so sánh')
q('tv1',1,'Từ nào chỉ sự vật?','lâu đài',['lâu đài','xây','vững','buồn'],['"lâu đài" là tên gọi của một vật.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')

# ---------- tv2
passage('tv2','Bạn mới của lớp 3C',
'Sáng thứ Hai, cô giáo dẫn vào lớp một bạn gái nhỏ nhắn. Cô giới thiệu: "Đây là bạn Mai, từ Đà Nẵng chuyển ra. Các em hãy giúp bạn nhé." Mai đứng nép bên cô, hai tay nắm chặt quai cặp. Giờ ra chơi, Tú rủ Mai chơi nhảy dây. Lan cho Mai mượn vở để chép bài còn thiếu. Chỉ vài ngày sau, Mai đã cười nói vui vẻ. Mai bảo: "Ở lớp mới, tớ có thêm thật nhiều bạn tốt."')
q('tv2',1,'Bạn Mai chuyển đến từ đâu?','Đà Nẵng',['Đà Nẵng','Hà Nội','Huế','Cần Thơ'],['Đọc lời cô giới thiệu.'],True)
q('tv2',2,'Chi tiết "Mai đứng nép bên cô, hai tay nắm chặt quai cặp" cho thấy Mai đang cảm thấy thế nào?','rụt rè, lo lắng',['rụt rè, lo lắng','vui sướng','tức giận','buồn ngủ'],['Đứng nép, nắm chặt quai cặp là dáng vẻ của người đang rụt rè, lo lắng ở nơi mới.'],True)
q('tv2',1,'Tú rủ Mai chơi trò gì?','nhảy dây',['nhảy dây','đá cầu','trốn tìm','cờ vua'],['Tìm câu có "Tú".'],True)
q('tv2',2,'Lan đã giúp Mai việc gì?','cho Mai mượn vở chép bài',['cho Mai mượn vở chép bài','dẫn Mai về nhà','mua quà cho Mai','xếp hàng giúp Mai'],['Tìm câu có "Lan".'],True)
q('tv2',3,'Vì sao chỉ vài ngày sau Mai đã cười nói vui vẻ?','vì các bạn trong lớp quan tâm, giúp đỡ Mai',['vì các bạn trong lớp quan tâm, giúp đỡ Mai','vì Mai được nghỉ học','vì Mai được điểm cao','vì Mai sắp về Đà Nẵng'],['Tú rủ Mai chơi, Lan cho mượn vở.','Nhờ các bạn giúp đỡ, Mai thấy vui.'],True)
q('tv2',3,'Em sẽ làm gì nếu lớp em có bạn mới chuyển đến?','làm quen, rủ bạn chơi và giúp bạn khi cần',['làm quen, rủ bạn chơi và giúp bạn khi cần','không nói chuyện với bạn','trêu bạn vì bạn nói giọng khác','kể xấu bạn với người khác'],['Học theo Tú và Lan: quan tâm, giúp đỡ bạn mới.'],True)
q('tv2',3,'Đặt câu hỏi cho bộ phận in hoa: "Giờ ra chơi, Tú RỦ MAI CHƠI NHẢY DÂY."','Giờ ra chơi, Tú làm gì?',['Giờ ra chơi, Tú làm gì?','Ai rủ Mai chơi nhảy dây?','Khi nào Tú rủ Mai chơi?','Tú là ai?'],['Bộ phận in hoa nói về hoạt động của Tú.','Hỏi về hoạt động thì dùng "làm gì?".'],skill=SK_ASK)
q('tv2',3,'Câu nào viết hoa tên riêng đúng?','Bạn Mai chuyển từ Đà Nẵng ra Hà Nội.',['Bạn Mai chuyển từ Đà Nẵng ra Hà Nội.','Bạn mai chuyển từ Đà Nẵng ra Hà Nội.','Bạn Mai chuyển từ đà nẵng ra Hà Nội.','Bạn Mai chuyển từ Đà Nẵng ra hà nội.'],['Tên người (Mai) và tên địa danh (Đà Nẵng, Hà Nội) đều phải viết hoa chữ cái đầu mỗi tiếng.'],skill='Viết hoa tên riêng')
q('tv2',1,'Từ nào chỉ đồ dùng học tập?','quyển vở',['quyển vở','quả bóng','cái nồi','cây chổi'],['Quyển vở là đồ dùng học tập.'],skill='Từ ngữ về trường học')

# ---------- tv3
passage('tv3','Bữa cơm chiều',
'Chiều nào mẹ đi làm về cũng muộn. Hôm nay, Bin quyết định giúp mẹ. Cậu vo gạo, cắm nồi cơm điện như mẹ đã chỉ. Chị Na nhặt rau, còn bố rửa cá. Khi mẹ về đến cửa, mùi cơm thơm đã lan khắp nhà. Mẹ ngạc nhiên rồi ôm Bin vào lòng. Bữa cơm hôm ấy chỉ có canh rau, cá kho và đĩa trứng, nhưng cả nhà ăn rất ngon. Bin nghĩ: được làm việc cùng mọi người thật vui.')
q('tv3',1,'Bin đã làm việc gì để giúp mẹ?','vo gạo, cắm nồi cơm',['vo gạo, cắm nồi cơm','nhặt rau','rửa cá','rửa bát'],['Tìm câu: "Cậu vo gạo, cắm nồi cơm điện".'],True)
q('tv3',1,'Ai nhặt rau?','chị Na',['chị Na','bố','Bin','mẹ'],['Tìm câu: "Chị Na nhặt rau".'],True)
q('tv3',2,'Vì sao Bin quyết định giúp mẹ?','vì chiều nào mẹ cũng đi làm về muộn',['vì chiều nào mẹ cũng đi làm về muộn','vì Bin bị phạt','vì Bin đói bụng','vì nhà có khách'],['Câu đầu cho biết mẹ đi làm về muộn, nên Bin muốn giúp mẹ.'],True)
q('tv3',3,'Vì sao bữa cơm đơn giản mà cả nhà ăn rất ngon?','vì cả nhà cùng nhau chuẩn bị bằng tình yêu thương',['vì cả nhà cùng nhau chuẩn bị bằng tình yêu thương','vì có nhiều món đắt tiền','vì ăn ở nhà hàng','vì mọi người rất đói'],['Bữa cơm chỉ có món đơn giản.','Điều làm bữa cơm ngon là mọi người cùng làm, thương nhau.'],True)
q('tv3',2,'Khi về nhà, mẹ đã làm gì?','ngạc nhiên rồi ôm Bin vào lòng',['ngạc nhiên rồi ôm Bin vào lòng','mắng Bin','đi nấu cơm lại','đi ngủ ngay'],['Tìm câu có "Mẹ ngạc nhiên".'],True)
q('tv3',3,'Đặt câu hỏi cho bộ phận in hoa: "Mùi cơm THƠM PHỨC."','Mùi cơm thế nào?',['Mùi cơm thế nào?','Mùi cơm là gì?','Ai nấu cơm?','Mùi cơm làm gì?'],['"thơm phức" là đặc điểm của mùi cơm.','Hỏi về đặc điểm thì dùng "thế nào?".'],skill=SK_ASK)
q('tv3',3,'Chọn câu dùng dấu phẩy đúng:','Bố, mẹ, chị Na và Bin cùng ăn cơm.',['Bố, mẹ, chị Na và Bin cùng ăn cơm.','Bố mẹ, chị Na, và, Bin cùng ăn cơm.','Bố mẹ chị Na và Bin, cùng ăn cơm.','Bố, mẹ chị, Na và Bin cùng ăn cơm.'],['Dấu phẩy ngăn cách các từ cùng loại đứng liền nhau: bố, mẹ, chị Na.','Trước "và" không cần dấu phẩy.'],skill='Dấu câu')
q('tv3',1,'Từ nào chỉ hoạt động trong bếp?','nấu',['nấu','thơm','cái bát','ngon'],['"nấu" là việc làm, nên là từ chỉ hoạt động.'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')

# ---------- tv4
passage('tv4','Bác bảo vệ trường em',
'Bác Ba là bảo vệ trường em. Sáng nào bác cũng đến từ rất sớm để mở cổng, quét sân. Khi trời mưa, bác cầm ô đứng ở cổng đưa các bạn nhỏ vào lớp. Bác còn sửa giúp chúng em những chiếc ghế bị gãy chân. Có lần, bạn Tuấn làm rơi ví tiền ở sân, bác nhặt được và mang lên tận lớp trả lại. Cả trường ai cũng quý bác. Ngày 20 tháng 11, lớp em đã làm tặng bác một tấm thiệp cảm ơn.')
q('tv4',1,'Bác Ba làm công việc gì ở trường?','bảo vệ',['bảo vệ','dạy học','nấu ăn','lái xe'],['Đọc câu đầu của bài.'],True)
q('tv4',2,'Khi trời mưa, bác Ba làm gì?','cầm ô đưa các bạn nhỏ vào lớp',['cầm ô đưa các bạn nhỏ vào lớp','đóng cổng trường','về nhà sớm','ngồi trong phòng'],['Tìm câu có "Khi trời mưa".'],True)
q('tv4',2,'Bác Ba đã làm gì khi nhặt được ví tiền của Tuấn?','mang lên lớp trả lại Tuấn',['mang lên lớp trả lại Tuấn','giữ lại cho mình','vứt đi','để ở cổng'],['Tìm câu có "ví tiền".'],True)
q('tv4',3,'Qua bài đọc, em thấy bác Ba là người thế nào?','chăm chỉ, tốt bụng và thật thà',['chăm chỉ, tốt bụng và thật thà','lười biếng','khó tính','hay quên'],['Đến sớm quét sân: chăm chỉ. Che ô, sửa ghế: tốt bụng. Trả lại ví: thật thà.'],True)
q('tv4',1,'Lớp em tặng bác Ba món quà gì?','tấm thiệp cảm ơn',['tấm thiệp cảm ơn','bó hoa','chiếc ô','hộp bánh'],['Đọc câu cuối của bài.'],True)
q('tv4',3,'Nếu nhặt được đồ của bạn, em nên làm gì?','tìm cách trả lại cho bạn hoặc nhờ thầy cô',['tìm cách trả lại cho bạn hoặc nhờ thầy cô','giữ lại dùng','vứt vào thùng rác','giấu đi'],['Học theo bác Ba: nhặt được của rơi thì trả lại người mất.'],skill='Vận dụng')
q('tv4',3,'Đặt câu hỏi cho bộ phận in hoa: "SÁNG NÀO bác cũng đến từ rất sớm."','Khi nào bác đến từ rất sớm?',['Khi nào bác đến từ rất sớm?','Ai đến từ rất sớm?','Bác đến đâu?','Bác làm gì?'],['"Sáng nào" chỉ thời gian.','Hỏi về thời gian thì dùng "Khi nào?".'],skill=SK_ASK)
q('tv4',2,'Từ nào chỉ người làm việc trong trường học?','thầy giáo',['thầy giáo','bác sĩ','nông dân','thợ may'],['Thầy giáo làm việc ở trường học.'],skill='Từ ngữ về trường học')

# ---------- tv5
passage('tv5','Mùa thu trong vườn bà',
'Mùa thu đến, vườn nhà bà đổi khác. Những quả hồng chín đỏ như những chiếc đèn lồng nhỏ treo trên cành. Cây na nở mắt, tỏa hương thơm dịu. Gió heo may thổi nhẹ, lá vàng rơi xào xạc dưới gốc cây. Đàn chim sẻ ríu rít chuyền cành, như đang hát mừng mùa thu. Em thích nhất là buổi chiều được cùng bà ngồi dưới gốc hồng, nghe bà kể chuyện ngày xưa.')
q('tv5',1,'Quả hồng chín được so sánh với gì?','những chiếc đèn lồng nhỏ',['những chiếc đèn lồng nhỏ','quả bóng','mặt trời','bông hoa'],['Tìm câu: "đỏ như những chiếc đèn lồng nhỏ".'],True)
q('tv5',1,'Lá vàng rơi dưới gốc cây tạo ra âm thanh gì?','xào xạc',['xào xạc','ríu rít','lộp độp','ào ào'],['Tìm câu có "lá vàng rơi".'],True)
q('tv5',2,'Bài văn tả cảnh vào mùa nào?','mùa thu',['mùa thu','mùa xuân','mùa hạ','mùa đông'],['Câu đầu: "Mùa thu đến".'],True)
q('tv5',3,'Câu "Đàn chim sẻ ríu rít chuyền cành, như đang hát mừng mùa thu" giúp em cảm nhận điều gì?','khu vườn mùa thu rất vui tươi, sinh động',['khu vườn mùa thu rất vui tươi, sinh động','khu vườn rất buồn','chim sẻ đang bị đói','trời sắp mưa to'],['Tả chim như đang hát làm khu vườn thêm vui, có sức sống.'],True)
q('tv5',3,'Vì sao bạn nhỏ thích nhất buổi chiều ngồi dưới gốc hồng?','vì được ở bên bà và nghe bà kể chuyện',['vì được ở bên bà và nghe bà kể chuyện','vì được ăn nhiều hồng','vì được chơi điện thoại','vì trời rất nóng'],['Đọc câu cuối của bài.'],True)
q('tv5',3,'Chọn từ thích hợp nhất điền vào chỗ trống: "Ông mặt trời đỏ rực như ..."','quả cầu lửa',['quả cầu lửa','cục đá','chiếc lá xanh','giọt nước'],['Cần sự vật cũng đỏ rực, tròn như mặt trời: quả cầu lửa.'],skill='Biện pháp so sánh')
q('tv5',3,'Câu nào là câu nêu đặc điểm?','Vườn nhà bà rất xanh tốt.',['Vườn nhà bà rất xanh tốt.','Bà tưới cây mỗi sáng.','Đây là vườn nhà bà.','Bà có trồng hồng không?'],['Câu nêu đặc điểm trả lời câu hỏi "thế nào?".','"rất xanh tốt" nói về đặc điểm của khu vườn.'],skill='Kiểu câu')
q('tv5',1,'Từ nào chỉ màu sắc?','vàng',['vàng','gió','rơi','cây'],['"vàng" là từ chỉ màu sắc (đặc điểm).'],skill='Từ chỉ sự vật, hoạt động, đặc điểm')

# ---------- tv6
passage('tv6','Chiếc bình hoa',
'Trong lúc chơi bóng trong nhà, Nam lỡ tay làm rơi chiếc bình hoa của mẹ. Chiếc bình vỡ tan. Nam sợ quá, vội nhặt mảnh vỡ cất đi. Tối đó, mẹ hỏi: "Ai làm vỡ bình hoa?" Em gái Nam sợ bị nghi nên òa khóc. Nam thấy lòng nặng trĩu. Cậu bước đến bên mẹ, nói nhỏ: "Con xin lỗi mẹ, con đã làm vỡ bình." Mẹ xoa đầu Nam: "Mẹ buồn vì chiếc bình, nhưng mẹ vui vì con dám nhận lỗi." Từ đó, Nam không chơi bóng trong nhà nữa.')
q('tv6',1,'Nam làm vỡ chiếc bình hoa khi đang làm gì?','chơi bóng trong nhà',['chơi bóng trong nhà','quét nhà','học bài','tưới hoa'],['Đọc câu đầu của bài.'],True)
q('tv6',2,'Lúc đầu, Nam đã làm gì sau khi làm vỡ bình?','sợ quá, nhặt mảnh vỡ cất đi',['sợ quá, nhặt mảnh vỡ cất đi','nói ngay với mẹ','đổ lỗi cho em','đi mua bình mới'],['Tìm câu: "Nam sợ quá, vội nhặt mảnh vỡ cất đi."'],True)
q('tv6',2,'Vì sao Nam thấy "lòng nặng trĩu"?','vì Nam giấu lỗi mà em gái lại bị nghi',['vì Nam giấu lỗi mà em gái lại bị nghi','vì Nam bị ốm','vì Nam làm mất bóng','vì Nam bị điểm kém'],['Em gái sợ bị nghi nên khóc, Nam thấy có lỗi.'],True)
q('tv6',3,'Vì sao mẹ vẫn vui dù chiếc bình đã vỡ?','vì Nam dám nhận lỗi',['vì Nam dám nhận lỗi','vì mẹ không thích chiếc bình','vì mẹ đã có bình mới','vì em gái nín khóc'],['Đọc lời mẹ: "mẹ vui vì con dám nhận lỗi".'],True)
q('tv6',3,'Câu chuyện khuyên em điều gì?','làm sai thì dũng cảm nhận lỗi và sửa lỗi',['làm sai thì dũng cảm nhận lỗi và sửa lỗi','làm sai thì nên giấu đi','đổ lỗi cho người khác','không bao giờ chơi bóng'],['Nam nhận lỗi và không chơi bóng trong nhà nữa: biết nhận lỗi và sửa lỗi.'],True)
q('tv6',3,'Câu nào là lời xin lỗi phù hợp nhất khi em lỡ làm hỏng bút của bạn?','Tớ xin lỗi, tớ lỡ làm hỏng bút của cậu. Tớ sẽ đền cậu nhé.',['Tớ xin lỗi, tớ lỡ làm hỏng bút của cậu. Tớ sẽ đền cậu nhé.','Bút của cậu hỏng rồi, kệ nó.','Tại bút của cậu dễ hỏng thôi.','Tớ không biết ai làm hỏng.'],['Lời xin lỗi tốt: nhận lỗi rõ ràng và muốn sửa lỗi.'],skill='Vận dụng')
q('tv6',3,'Đặt câu hỏi cho bộ phận in hoa: "Nam làm vỡ bình VÌ CHƠI BÓNG TRONG NHÀ."','Vì sao Nam làm vỡ bình?',['Vì sao Nam làm vỡ bình?','Nam làm gì?','Ai làm vỡ bình?','Khi nào Nam làm vỡ bình?'],['Bộ phận in hoa nêu nguyên nhân.','Hỏi về nguyên nhân thì dùng "Vì sao?".'],skill=SK_ASK)
q('tv6',2,'Câu "Ai làm vỡ bình hoa?" là câu gì?','câu hỏi',['câu hỏi','câu kể','câu cảm','câu khiến'],['Câu dùng để hỏi, có từ "ai" và dấu chấm hỏi: câu hỏi.'],skill='Kiểu câu')

# ---------- tv7
passage('tv7','Lá cờ trên sân trường',
'Sáng thứ Hai nào trường em cũng chào cờ. Cả trường xếp hàng ngay ngắn trên sân. Khi tiếng trống vang lên, lá cờ đỏ sao vàng từ từ kéo lên đỉnh cột. Chúng em đứng nghiêm, hát vang bài Quốc ca. Cô Tổng phụ trách kể rằng lá cờ là biểu tượng của Tổ quốc Việt Nam, màu đỏ tượng trưng cho máu của những người đã hi sinh để giữ gìn đất nước. Nhìn lá cờ bay trong nắng sớm, em thấy tự hào vô cùng.')
q('tv7',1,'Trường em chào cờ vào lúc nào?','sáng thứ Hai',['sáng thứ Hai','chiều thứ Sáu','sáng Chủ nhật','tối thứ Bảy'],['Đọc câu đầu của bài.'],True)
q('tv7',1,'Khi chào cờ, các bạn hát bài gì?','Quốc ca',['Quốc ca','Đội ca','bài hát thiếu nhi','bài hát về mẹ'],['Tìm câu: "hát vang bài Quốc ca".'],True)
q('tv7',2,'Theo cô Tổng phụ trách, lá cờ là biểu tượng của gì?','Tổ quốc Việt Nam',['Tổ quốc Việt Nam','trường học','gia đình','lớp học'],['Tìm câu có "biểu tượng".'],True)
q('tv7',2,'Khi lá cờ được kéo lên, các bạn làm gì?','đứng nghiêm và hát Quốc ca',['đứng nghiêm và hát Quốc ca','chạy nhảy','nói chuyện riêng','ngồi xuống'],['Tìm câu: "Chúng em đứng nghiêm, hát vang bài Quốc ca."'],True)
q('tv7',3,'Vì sao bạn nhỏ cảm thấy tự hào khi nhìn lá cờ?','vì hiểu lá cờ tượng trưng cho Tổ quốc và sự hi sinh của cha ông',['vì hiểu lá cờ tượng trưng cho Tổ quốc và sự hi sinh của cha ông','vì lá cờ rất to','vì được nghỉ học','vì trời nắng đẹp'],['Cô kể ý nghĩa của lá cờ; hiểu điều đó, bạn nhỏ thấy tự hào.'],True)
q('tv7',3,'Khi chào cờ, em nên có thái độ thế nào?','đứng nghiêm trang, không nói chuyện riêng',['đứng nghiêm trang, không nói chuyện riêng','cười đùa với bạn','ngồi xổm','chạy ra ngoài'],['Chào cờ là nghi lễ thể hiện lòng yêu nước, cần nghiêm trang.'],skill='Vận dụng')
q('tv7',3,'Sắp xếp các từ thành câu đúng: "bay / lá cờ / trong gió / phấp phới"','Lá cờ bay phấp phới trong gió.',['Lá cờ bay phấp phới trong gió.','Trong gió phấp phới lá cờ bay.','Bay lá cờ trong gió phấp phới.','Phấp phới bay trong lá cờ gió.'],['Câu cần có: ai/cái gì (lá cờ) + làm gì, thế nào (bay phấp phới) + ở đâu (trong gió).'],skill='Sắp xếp từ thành câu')
q('tv7',2,'Tên nước ta viết thế nào cho đúng?','Việt Nam',['Việt Nam','việt nam','Việt nam','việt Nam'],['Tên nước viết hoa chữ cái đầu của mỗi tiếng.'],skill='Viết hoa tên riêng')

# ---------- tv8
passage('tv8','Giọt nước quý giá',
'Sáng nay, Minh đánh răng mà quên khoá vòi, nước chảy tràn ra bồn. Bà thấy vậy liền khoá vòi lại và kể: "Ở nhiều vùng núi cao, các bạn nhỏ phải đi bộ rất xa mới lấy được một can nước." Minh ngạc nhiên lắm. Từ hôm đó, Minh dùng cốc để đánh răng, tắm xong thì khoá vòi ngay. Minh còn lấy nước vo gạo để tưới cây. Minh dán lên tường nhà tắm một tờ giấy: "Tiết kiệm nước là bảo vệ Trái Đất."')
q('tv8',1,'Minh đã quên làm gì khi đánh răng?','khoá vòi nước',['khoá vòi nước','lấy kem đánh răng','rửa mặt','súc miệng'],['Đọc câu đầu của bài.'],True)
q('tv8',2,'Bà kể cho Minh nghe chuyện gì?','các bạn vùng núi phải đi rất xa mới lấy được nước',['các bạn vùng núi phải đi rất xa mới lấy được nước','chuyện cổ tích','chuyện đi biển','chuyện trồng cây'],['Đọc lời bà trong dấu ngoặc kép.'],True)
q('tv8',2,'Minh dùng nước vo gạo để làm gì?','tưới cây',['tưới cây','rửa tay','nấu canh','lau nhà'],['Tìm câu có "nước vo gạo".'],True)
q('tv8',3,'Những việc làm mới của Minh cho thấy điều gì?','Minh đã biết tiết kiệm nước',['Minh đã biết tiết kiệm nước','Minh không thích đánh răng','Minh lười tắm','Minh thích nghịch nước'],['Dùng cốc, khoá vòi ngay, dùng lại nước vo gạo: đều là tiết kiệm nước.'],True)
q('tv8',3,'Việc làm nào dưới đây cũng giúp tiết kiệm nước giống Minh?','khoá vòi khi xoa xà phòng',['khoá vòi khi xoa xà phòng','để vòi chảy khi đi ra ngoài','xả nước rửa xe hằng ngày','tắm thật lâu'],['Khoá vòi khi không dùng nước là cách tiết kiệm nước.'],True)
q('tv8',3,'Đặt câu hỏi cho bộ phận in hoa: "Minh dán tờ giấy LÊN TƯỜNG NHÀ TẮM."','Minh dán tờ giấy ở đâu?',['Minh dán tờ giấy ở đâu?','Ai dán tờ giấy?','Minh làm gì?','Khi nào Minh dán tờ giấy?'],['Bộ phận in hoa chỉ nơi chốn.','Hỏi về nơi chốn thì dùng "ở đâu?".'],skill=SK_ASK)
q('tv8',3,'Câu nào là câu khiến phù hợp để nhắc bạn tiết kiệm nước?','Cậu hãy khoá vòi nước lại nhé!',['Cậu hãy khoá vòi nước lại nhé!','Vòi nước đang chảy.','Cậu có khoá vòi không?','Nước mát quá!'],['Câu khiến dùng để đề nghị, nhắc nhở, thường có "hãy", "nhé".'],skill='Kiểu câu')
q('tv8',1,'Từ nào chỉ hiện tượng tự nhiên?','mưa',['mưa','cái cốc','đánh răng','tiết kiệm'],['Mưa là hiện tượng tự nhiên.'],skill='Từ ngữ về thiên nhiên')
