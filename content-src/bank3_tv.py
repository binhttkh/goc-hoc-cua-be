# Ngân hàng câu hỏi gốc Tiếng Việt lớp 3 (Kết nối tri thức với cuộc sống).
# Mỗi chủ điểm có 1 bài đọc do Góc học của bé tự viết (không chép từ sách) kèm câu hỏi đọc hiểu,
# và câu hỏi luyện từ và câu, chính tả bám theo nội dung chủ điểm.
# Mức 1: nhận biết thông tin trong bài; mức 2: hiểu, kết nối; mức 3: vận dụng, nêu ý kiến.
P = {}   # bài đọc theo chủ đề
T = []
def passage(topic, title, text):
    P[topic] = dict(title=title, text=text)
def q(topic, lv, text, ans, opts, steps, read=False, skill=None):
    T.append(dict(topic=topic, lv=lv, q=text, a=ans, opts=opts, steps=steps, read=read, skill=skill))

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
