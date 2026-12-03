const DATA = `
#Galaxy A|Samsung|Galaxy
@A07S
4/64 Black|10300|k
4/64 Green|10300|k
4/64 Violet|10300|z
4/64 Violet|10300|k
4/128 Green|11550|k
@A07
4/128GB Black|11900|u
4/128GB Green|11900|u
@A08
6/128 Green|15600|k
@A17
4/128 Black|15300|z
4/128 Blue|15500|z
4/128 Gray|15300|z
8/256 Black|20000|m
8/256 Blue|20000|m
8/256 Gray|20000|m
@A18
4/128 Blue|16300|k
4/128 Silver|16500|z
8/256 Black|22900|k
8/256 Blue|22900|k
8/256 Silver|22900|k
@A27
6/128 Blue 5G|21800|z
6/128 Pink 5G|21100|r
8/256 Black 5G|24900|m
8/256 Blue 5G|24900|m
8/256 Pink 5G|26800|r
@A36
8/256GB Black|25200|u
8/256GB Lavander|25200|u
8/256GB White|25200|u
8/256GB Lime|25200|u
@A37
8/128 Charcoal 5G|25300|z
8/128 Charcoal 5G|25300|r
8/128 Lavender 5G|25300|z
8/128 Lavender 5G|25300|r
8/128 White 5G|24900|k
8/256 Charcoal 5G|28900|k
12/256 GrayGreen 5G|29800|m
@A57
8/128 Gray 5G|29700|r
8/128 Icyblue 5G|29200|z
8/128 Icyblue 5G|29300|k
8/128 Lilac 5G|29300|k
8/128 Navi 5G|29500|z
8/256 Gray 5G|34200|r
8/256 Lilac 5G|35100|r
12/256 Gray 5G|39300|d
12/256 Icyblue 5G|39300|d
12/256 Lilac 5G|39500|d
12/256 Navi 5G|39000|d
12/512 Gray 5G|40900|m
12/512 Icyblue 5G|42500|z
12/512 Navi 5G|40000|m
#Galaxy S25|Samsung|Galaxy
@S25 FE
8/128 Jet Black 5G|37700|i
8/128 Navi 5G|37700|i
8/256 Jet Black 5G|42300|i
8/256 White 5G|44600|z
@S25
12/256 Ice Blue 5G|49700|i
12/256 Mint 5G|48900|i
12/256 Navi 5G|49900|i
12/256 Silver 5G|48700|i
@S25 Ultra
12/256 Black 5G|69400|z
12/256 Gray 5G|69400|z
12/256 SilverBlue 5G|68700|z
12/256 WhiteSilver 5G|68900|z
12/512 Black 5G|72700|z
12/512 Gray 5G|73400|z
12/512 Jet Black 5G|75700|z
12/512 SilverBlue 5G|73900|z
12/1tb Black 5G|79100|z
12/1tb Gray 5G|78900|z
12/1tb SilverBlue 5G|78900|z
12/1tb WhiteSilver 5G|78900|z
#Galaxy S26|Samsung|Galaxy
@S26 FE
8/128 BlueBerry|41400|k
8/128 Graphite|41400|k
8/128 Pistachio|41200|k
8/256 BlueBerry|44100|k
8/256 Graphite|45600|k
8/256 Pistachio|43900|k
@S26
12/256 Black|59400|k
12/256 Cobalt Violet|58800|k
12/256 Pink Gold|59200|i
12/256 Silver|60100|i
12/256 Sky Blue|59100|k
12/256 White|59600|z
12/256 White|59400|i
12/256 White|59600|k
12/512 Black|69400|z
12/512 Cobalt Violet|69900|k
12/512 White|69400|k
@S26+
12/256 Black|70900|z
12/256 Cobalt Violet|69700|z
12/256 Cobalt Violet|69900|k
12/256 Sky Blue|69100|k
12/256 White|69100|k
12/512 Black|75100|k
12/512 Cobalt Violet|75700|k
12/512 Sky Blue|75400|z
12/512 White|75900|k
@S26 Ultra
12/256 Black|81900|z
12/256 Black|80900|m
12/256 Cobalt Violet|81200|k
12/256 Cobalt Violet|81400|r
12/256 Sky Blue|81300|z
12/256 White|81900|z
12/512 Black|93900|z
12/512 Cobalt Violet|93900|z
12/512 Sky Blue|93500|k
12/512 White|93900|z
16/1tb Black|118400|z
16/1tb Cobalt Violet|117900|z
16/1tb Sky Blue|117900|z
16/1tb White|117900|z
#Z Flip · Fold|Samsung|Galaxy
@Z Flip8
12/256 Cream|74400|k
12/256 Graphite|70900|k
12/256 Pink|77900|k
12/512 Cream|81400|z
12/512 Cream|81900|k
12/512 Graphite|78400|z
@Z Fold8
12/256 Graphite|105400|d
12/256 Graphite|105900|z
12/256 Graphite|106400|k
12/512 Cream|120900|z
12/512 Graphite|120400|d
@Z Fold8 Ultra
12/256 Cream|113400|z
12/256 Graphite|115100|k
12/256 Violet|114900|z
12/512 Cream|131900|k
12/512 Graphite|135900|z
12/512 Graphite|132900|m
12/512 Violet|133400|z
12/512 Violet|131900|m
#Планшеты|Samsung|Galaxy
@Tab A11
4/64 Gray LTE X135|11700|k
4/64 Silver LTE X135|11900|k
4/64GB Gray Wi-Fi|10700|k
8/128GB Gray Wi-Fi|14700|k
8/128GB Gray LTE|16700|k
@Tab S10 Lite
5G 8/256GB Coral Red|38500|r
#Часы|Samsung|
@Galaxy Watch Ultra2 47
Titanium Gray LTE L715 (2026)|35600|
Titanium Gray LTE L715 (2026)|35000|m
Titanium Silver LTE L715 (2026)|35600|
Titanium Silver LTE L715 (2026)|35000|m
@Galaxy Watch Ultra 47
Titanium Gray LTE L705 (2025)|26000|
Titanium Silver LTE L705 (2025)|25800|
Titanium White LTE L705 (2025)|25300|
@Galaxy Watch 8 40
Graphite L320|15100|
Silver L320|16100|
@Galaxy Watch 8 44
Graphite L330|16300|
Silver L330|16100|
@Galaxy Watch 8 Classic 46
Black L500|22300|
White L500|19300|m
@Galaxy Watch 9 40
Graphite L340|20800|k
@Galaxy Watch 9 44
Graphite L350|23300|
Graphite L350|23300|k
Silver L350|22300|k
#Наушники · зарядка|Samsung|
@Galaxy Buds Core
Black R410|3500|
White R410|3500|
@Galaxy Buds4 Pro
Black R640|13300|
White R640|14300|
@Galaxy Buds4
Black R540|9800|
Black R540|9800|k
White R540|10000|k
@Power Adapter 25W + Cable USB-C 1 m
Adapter + Cable|2100|
#Яндекс Станция||
@Яндекс Станция Миди
Черные|13450|r||на YaGPT
@Яндекс Станция Стрит
Зеленые|7450|r||на YaGPT
Серые|7450|r||на YaGPT
Черные|7450|r||на YaGPT
@Яндекс Станция 3
Черные|21400|r||на YaGPT
@Яндекс Станция Макс
Черный|27400|r||на YaGPT
Зеленый|27900|r||на YaGPT
@Яндекс Станция Мини 3
Черные|7450|r||на YaGPT
@Яндекс Станция Лайт 2 (с часами)
Синие|5150|r||на YaGPT
#Противоударные||
@Ulefone Armor Rung King 2 Pro
4/64GB Black|11900|e|2|4 550 мАч
@Ulefone Armor 24
12/256GB Black|20900|e|35|22 000 мАч
@Ulefone Armor 25T Pro
8/256GB Black|25800|e|2|6 500 мАч
@Ulefone Armor 33
12/512GB Black|26500|e|5|25 500 мАч
@Oukitel WP66
12/512GB Black|25900|e|6|11 000 мАч
@Oukitel WP55 Pro
16/512GB|23000|e|8|11 000 мАч
@Oukitel WP210
12/512GB Black|26900|e|11|8 800 мАч
@Oukitel WP100 Plus
12/512GB Black|27500|e|5|33 000 мАч
@Oukitel WP300
12/512GB Black|27900|e|5|16 000 мАч
@Cubot King Kong X 5G
16/256GB Black|22900|e|13|10 200 мАч
16/512GB Black|24400|e|36|10 200 мАч
@Cubot King Kong X Pro 5G
24/256GB Black|26200|e|14|10 200 мАч
@Cubot King Kong Tab 65
4/128GB Black|9900|e|4|6 200 мАч
@Cubot King Kong Tab 2
8/256GB Black|19200|e|16|20 400 мАч
@Oukitel Rung King Pad Pro
8/128GB Black|15400|e|4|10 200 мАч
@Oukitel Rung King Pad 2 Pro
8/128GB Black|15800|e|7|10 200 мАч
`;
