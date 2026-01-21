const conferences = [
    {
        "name": "ICRA 2025",
        "type": "Submission",
        "deadline": "2024-07-15T12:00:00Z",
        "desc": "IEEE International Conference on Robotics and Automation",
        "location": "Atlanta, USA",
        "landmark": "London Eye",
        "link": "https://2025.ieee-icra.org",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2025",
        "type": "submission",
        "deadline": "2024-07-15T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, USA",
        "landmark": "",
        "link": "https://wacv2025.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "WSDM 2025",
        "type": "abstract",
        "deadline": "2024-08-07T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Hannover, Germany",
        "landmark": "",
        "link": "https://www.wsdm-conference.org/2025/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "AAAI 2025",
        "type": "abstract",
        "deadline": "2024-08-07T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-25/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "WSDM 2025",
        "type": "paper",
        "deadline": "2024-08-14T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Hannover, Germany",
        "landmark": "",
        "link": "https://www.wsdm-conference.org/2025/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "AAAI 2025",
        "type": "paper",
        "deadline": "2024-08-15T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-25/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "CHI 2025",
        "type": "abstract",
        "deadline": "2024-09-05T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Yokohama, Japan",
        "landmark": "",
        "link": "https://chi2025.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CHI 2025",
        "type": "paper",
        "deadline": "2024-09-12T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Yokohama, Japan",
        "landmark": "",
        "link": "https://chi2025.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "COLING 2025",
        "type": "submission",
        "deadline": "2024-09-16T23:59:59Z",
        "desc": "International Conference on Computational Linguistics",
        "location": "Abu Dhabi, UAE",
        "landmark": "",
        "link": "https://coling2025.org/",
        "acceptance_rates": "'22: 33.4% | '20: 33.4% | '18: 37.4%"
    },
    {
        "name": "ICLR 2025",
        "type": "abstract",
        "deadline": "2024-09-27T23:59:59Z",
        "desc": "International Conference on Learning Representations",
        "location": "Singapore, Singapore",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2025",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "ALT 2025",
        "type": "Submission",
        "deadline": "2024-10-01T09:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Milan, Italy",
        "landmark": "",
        "link": "https://algorithmiclearningtheory.org/alt2025/",
        "acceptance_rates": ""
    },
    {
        "name": "ICLR 2025",
        "type": "submission",
        "deadline": "2024-10-01T23:59:59Z",
        "desc": "International Conference on Learning Representations",
        "location": "Singapore, Singapore",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2025",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "ECIR 2025",
        "type": "abstract",
        "deadline": "2024-10-02T23:59:59Z",
        "desc": "European Conference on Information Retrieval",
        "location": "Lucca, Tuscany",
        "landmark": "",
        "link": "https://ecir2025.eu/",
        "acceptance_rates": ""
    },
    {
        "name": "AISTATS 2025",
        "type": "abstract",
        "deadline": "2024-10-03T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Mai Khao, Thailand",
        "landmark": "Caves of Hercules",
        "link": "https://aistats.org/aistats2025",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "Eurographics 2025",
        "type": "Submission",
        "deadline": "2024-10-03T23:59:59Z",
        "desc": "The 46th Annual Conference of the European Association for Computer Graphics",
        "location": "London, UK",
        "landmark": "",
        "link": "https://www.eg.org/wp/event/eurographics-2025/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2025",
        "type": "abstract",
        "deadline": "2024-10-09T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Detroit, United States",
        "landmark": "",
        "link": "https://aamas2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ECIR 2025",
        "type": "paper",
        "deadline": "2024-10-09T23:59:59Z",
        "desc": "European Conference on Information Retrieval",
        "location": "Lucca, Tuscany",
        "landmark": "",
        "link": "https://ecir2025.eu/",
        "acceptance_rates": ""
    },
    {
        "name": "AISTATS 2025",
        "type": "paper",
        "deadline": "2024-10-10T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Mai Khao, Thailand",
        "landmark": "Caves of Hercules",
        "link": "https://aistats.org/aistats2025",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "NAACL 2025",
        "type": "Submission",
        "deadline": "2024-10-15T23:59:59Z",
        "desc": "The Annual Conference of the North American Chapter of the Association for Computational Linguistics",
        "location": "Albuquerque, New Mexico",
        "landmark": "Space Needle",
        "link": "https://2025.naacl.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2025",
        "type": "paper",
        "deadline": "2024-10-16T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Detroit, United States",
        "landmark": "",
        "link": "https://aamas2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CVPR 2025",
        "type": "Submission",
        "deadline": "2024-11-14T23:59:00Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Nashville, Tennessee",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2025/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "ESANN 2025",
        "type": "paper",
        "deadline": "2024-11-20T00:00:00Z",
        "desc": "European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning",
        "location": "Bruges, Belgium",
        "landmark": "",
        "link": "https://www.esann.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CPAL 2025",
        "type": "submission",
        "deadline": "2024-11-25T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "Stanford, USA",
        "landmark": "",
        "link": "https://cpal.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "AAAI 2025",
        "type": "notification",
        "deadline": "2024-12-09T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-25/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "AAAI 2025",
        "type": "camera_ready",
        "deadline": "2024-12-19T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-25/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "CEC 2025",
        "type": "Submission",
        "deadline": "2025-01-15T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Hangzhou, China",
        "landmark": "",
        "link": "https://www.cec2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2025",
        "type": "submission",
        "deadline": "2025-01-16T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://s2025.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2025",
        "type": "abstract",
        "deadline": "2025-01-16T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Montreal, Canada",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2025.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "RSS 2025",
        "type": "abstract",
        "deadline": "2025-01-17T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Los Angeles, USA",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2025",
        "type": "paper",
        "deadline": "2025-01-23T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://s2025.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2025",
        "type": "abstract",
        "deadline": "2025-01-23T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2025",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "IJCAI 2025",
        "type": "paper",
        "deadline": "2025-01-23T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Montreal, Canada",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2025.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "RSS 2025",
        "type": "paper",
        "deadline": "2025-01-24T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Los Angeles, USA",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2025",
        "type": "paper",
        "deadline": "2025-01-30T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2025",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "IJCNN 2025",
        "type": "submission",
        "deadline": "2025-01-30T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Rome, Italy",
        "landmark": "",
        "link": "https://2025.ijcnn.org/",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2025",
        "type": "abstract",
        "deadline": "2025-02-03T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2025.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "SGP 2025",
        "type": "abstract",
        "deadline": "2025-02-04T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "COLT 2025",
        "type": "submission",
        "deadline": "2025-02-06T16:59:59Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "Lyon, France",
        "landmark": "Balboa Park",
        "link": "https://learningtheory.org/colt2025/",
        "acceptance_rates": "'20: 30.9% | '19: 30.0% | '18: 27.2%"
    },
    {
        "name": "SGP 2025",
        "type": "paper",
        "deadline": "2025-02-07T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2025",
        "type": "paper",
        "deadline": "2025-02-10T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2025.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "UAI 2025",
        "type": "Submission",
        "deadline": "2025-02-10T23:59:59Z",
        "desc": "Conference on Uncertainty in Artificial Intelligence",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Rijksmuseum",
        "link": "https://www.auai.org/uai2025/",
        "acceptance_rates": "'25: 30.7% | '24: 26.9% | '23: 31.2%"
    },
    {
        "name": "MathAI 2025",
        "type": "abstract",
        "deadline": "2025-02-14T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": "",
        "link": "https://mathai.club",
        "acceptance_rates": ""
    },
    {
        "name": "ACL 2025",
        "type": "paper",
        "deadline": "2025-02-15T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park",
        "link": "https://2025.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "MathAI 2025",
        "type": "paper",
        "deadline": "2025-02-19T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": "",
        "link": "https://mathai.club",
        "acceptance_rates": ""
    },
    {
        "name": "RLC 2025",
        "type": "abstract",
        "deadline": "2025-02-21T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Edmonton, Canada",
        "landmark": "",
        "link": "https://rl-conference.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "CoLLAs 2025",
        "type": "abstract",
        "deadline": "2025-02-26T23:59:59Z",
        "desc": "Conference on Lifelong Learning Agents",
        "location": "Philadelphia, USA",
        "landmark": "",
        "link": "https://lifelong-ml.cc",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "abstract",
        "deadline": "2025-02-28T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": "",
        "link": "https://www.icdar2025.com/home",
        "acceptance_rates": ""
    },
    {
        "name": "RLC 2025",
        "type": "paper",
        "deadline": "2025-02-28T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Edmonton, Canada",
        "landmark": "",
        "link": "https://rl-conference.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "IROS 2025",
        "type": "paper",
        "deadline": "2025-03-02T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Hangzhou, China",
        "landmark": "Tokyo Tower",
        "link": "http://www.iros25.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CoLLAs 2025",
        "type": "paper",
        "deadline": "2025-03-03T23:59:59Z",
        "desc": "Conference on Lifelong Learning Agents",
        "location": "Philadelphia, USA",
        "landmark": "",
        "link": "https://lifelong-ml.cc",
        "acceptance_rates": ""
    },
    {
        "name": "ICCV 2025",
        "type": "abstract",
        "deadline": "2025-03-04T09:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower",
        "link": "https://iccv.thecvf.com/Conferences/2025",
        "acceptance_rates": "'25: 24.2% | '19: 25.0% | '17: 29.0%"
    },
    {
        "name": "ECML PKDD 2025",
        "type": "abstract",
        "deadline": "2025-03-07T23:59:59Z",
        "desc": "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases",
        "location": "Porto, Portugal",
        "landmark": "",
        "link": "https://ecmlpkdd.org/2025/",
        "acceptance_rates": ""
    },
    {
        "name": "ICCV 2025",
        "type": "paper",
        "deadline": "2025-03-08T09:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower",
        "link": "https://iccv.thecvf.com/Conferences/2025",
        "acceptance_rates": "'25: 24.2% | '19: 25.0% | '17: 29.0%"
    },
    {
        "name": "MathAI 2025",
        "type": "notification",
        "deadline": "2025-03-10T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": "",
        "link": "https://mathai.club",
        "acceptance_rates": ""
    },
    {
        "name": "CoNLL 2025",
        "type": "paper",
        "deadline": "2025-03-14T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://conll.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ECML PKDD 2025",
        "type": "paper",
        "deadline": "2025-03-14T23:59:59Z",
        "desc": "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases",
        "location": "Porto, Portugal",
        "landmark": "",
        "link": "https://ecmlpkdd.org/2025/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "paper",
        "deadline": "2025-03-14T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": "",
        "link": "https://www.icdar2025.com/home",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2025",
        "type": "notification",
        "deadline": "2025-03-15T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "supplementary",
        "deadline": "2025-03-19T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": "",
        "link": "https://www.icdar2025.com/home",
        "acceptance_rates": ""
    },
    {
        "name": "KSEM 2025",
        "type": "submission",
        "deadline": "2025-03-20T23:59:59Z",
        "desc": "International Conference on Knowledge Science, Engineering and Management",
        "location": "Macao, China",
        "landmark": "",
        "link": "https://ksem2025.scimeeting.cn/",
        "acceptance_rates": ""
    },
    {
        "name": "COLM 2025",
        "type": "abstract",
        "deadline": "2025-03-22T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://colmweb.org/cfp.html",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2025",
        "type": "review_release",
        "deadline": "2025-03-25T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2025",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "COLM 2025",
        "type": "paper",
        "deadline": "2025-03-28T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://colmweb.org/cfp.html",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-03-29T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "ICANN 2025",
        "type": "submission",
        "deadline": "2025-03-29T23:59:59Z",
        "desc": "International Conference on Artificial Neural Networks",
        "location": "Kaunas, Lithuania",
        "landmark": "",
        "link": "https://e-nns.org/icann2025/",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2025",
        "type": "rebuttal_end",
        "deadline": "2025-03-31T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2025",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "IJCNN 2025",
        "type": "notification",
        "deadline": "2025-03-31T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Rome, Italy",
        "landmark": "",
        "link": "https://2025.ijcnn.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "abstract",
        "deadline": "2025-04-04T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": "",
        "link": "https://acmmm2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2025",
        "type": "rebuttal_start",
        "deadline": "2025-04-04T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2025.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-04-05T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2025",
        "type": "abstract",
        "deadline": "2025-04-08T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2025",
        "type": "paper",
        "deadline": "2025-04-11T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "paper",
        "deadline": "2025-04-11T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": "",
        "link": "https://acmmm2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2025",
        "type": "rebuttal_end",
        "deadline": "2025-04-18T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2025.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "ACL 2025",
        "type": "commitment_deadline",
        "deadline": "2025-04-20T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park",
        "link": "https://2025.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "IJCAI 2025",
        "type": "notification",
        "deadline": "2025-04-28T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Montreal, Canada",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2025.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "ECAI 2025",
        "type": "abstract",
        "deadline": "2025-04-29T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "CoRL 2025",
        "type": "Submission",
        "deadline": "2025-04-30T23:59:59Z",
        "desc": "The Conference on Robot Learning",
        "location": "Seoul, South Korea",
        "landmark": "",
        "link": "https://www.corl.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2025",
        "type": "notification",
        "deadline": "2025-05-01T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2025",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "IJCNN 2025",
        "type": "camera_ready",
        "deadline": "2025-05-01T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Rome, Italy",
        "landmark": "",
        "link": "https://2025.ijcnn.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2025",
        "type": "paper",
        "deadline": "2025-05-06T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "ICCV 2025",
        "type": "review_release",
        "deadline": "2025-05-09T23:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower",
        "link": "https://iccv.thecvf.com/Conferences/2025",
        "acceptance_rates": "'25: 24.2% | '19: 25.0% | '17: 29.0%"
    },
    {
        "name": "RLC 2025",
        "type": "notification",
        "deadline": "2025-05-09T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Edmonton, Canada",
        "landmark": "",
        "link": "https://rl-conference.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "ICCV 2025",
        "type": "rebuttal_start",
        "deadline": "2025-05-10T00:00:00Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower",
        "link": "https://iccv.thecvf.com/Conferences/2025",
        "acceptance_rates": "'25: 24.2% | '19: 25.0% | '17: 29.0%"
    },
    {
        "name": "NeurIPS 2025",
        "type": "abstract",
        "deadline": "2025-05-11T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center",
        "link": "https://neurips.cc/",
        "acceptance_rates": "'25: 24.5% | '24: 25.8%"
    },
    {
        "name": "ACL 2025",
        "type": "notification",
        "deadline": "2025-05-15T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park",
        "link": "https://2025.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "NeurIPS 2025",
        "type": "paper",
        "deadline": "2025-05-15T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center",
        "link": "https://neurips.cc/",
        "acceptance_rates": "'25: 24.5% | '24: 25.8%"
    },
    {
        "name": "CIKM 2025",
        "type": "abstract",
        "deadline": "2025-05-16T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": "",
        "link": "https://cikm2025.org/",
        "acceptance_rates": "'21: 21.7% | '20: 21.0% | '19: 19.4%"
    },
    {
        "name": "SGP 2025",
        "type": "notification",
        "deadline": "2025-05-16T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "ICCV 2025",
        "type": "rebuttal_end",
        "deadline": "2025-05-16T23:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower",
        "link": "https://iccv.thecvf.com/Conferences/2025",
        "acceptance_rates": "'25: 24.2% | '19: 25.0% | '17: 29.0%"
    },
    {
        "name": "KDD 2025",
        "type": "notification",
        "deadline": "2025-05-16T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2025.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "NeurIPS 2025",
        "type": "supplementary",
        "deadline": "2025-05-22T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center",
        "link": "https://neurips.cc/",
        "acceptance_rates": "'25: 24.5% | '24: 25.8%"
    },
    {
        "name": "CIKM 2025",
        "type": "paper",
        "deadline": "2025-05-23T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": "",
        "link": "https://cikm2025.org/",
        "acceptance_rates": "'21: 21.7% | '20: 21.0% | '19: 19.4%"
    },
    {
        "name": "CoNLL 2025",
        "type": "notification",
        "deadline": "2025-05-23T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://conll.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-05-30T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "ACL 2025",
        "type": "camera_ready",
        "deadline": "2025-05-30T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park",
        "link": "https://2025.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "KSEM 2025",
        "type": "notification",
        "deadline": "2025-05-30T23:59:59Z",
        "desc": "International Conference on Knowledge Science, Engineering and Management",
        "location": "Macao, China",
        "landmark": "",
        "link": "https://ksem2025.scimeeting.cn/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-06-06T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": "",
        "link": "https://sgp2025.my.canva.site/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "notification",
        "deadline": "2025-06-06T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": "",
        "link": "https://www.icdar2025.com/home",
        "acceptance_rates": ""
    },
    {
        "name": "ICDM 2025",
        "type": "paper",
        "deadline": "2025-06-06T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Washington DC, USA",
        "landmark": "",
        "link": "https://www3.cs.stonybrook.edu/~icdm2025/index.html",
        "acceptance_rates": "'21: 9.9% | '20: 9.8% | '19: 9.1%"
    },
    {
        "name": "ACM MM 2025",
        "type": "rebuttal_start",
        "deadline": "2025-06-09T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": "",
        "link": "https://acmmm2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2025",
        "type": "camera_ready",
        "deadline": "2025-06-09T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2025",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "KSEM 2025",
        "type": "camera_ready",
        "deadline": "2025-06-15T23:59:59Z",
        "desc": "International Conference on Knowledge Science, Engineering and Management",
        "location": "Macao, China",
        "landmark": "",
        "link": "https://ksem2025.scimeeting.cn/",
        "acceptance_rates": ""
    },
    {
        "name": "CoNLL 2025",
        "type": "camera_ready",
        "deadline": "2025-06-17T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://conll.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "rebuttal_end",
        "deadline": "2025-06-19T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": "",
        "link": "https://acmmm2025.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICCV 2025",
        "type": "notification",
        "deadline": "2025-06-20T23:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower",
        "link": "https://iccv.thecvf.com/Conferences/2025",
        "acceptance_rates": "'25: 24.2% | '19: 25.0% | '17: 29.0%"
    },
    {
        "name": "ECAI 2025",
        "type": "rebuttal_start",
        "deadline": "2025-06-23T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2025",
        "type": "rebuttal_end",
        "deadline": "2025-06-25T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "camera_ready",
        "deadline": "2025-06-27T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": "",
        "link": "https://www.icdar2025.com/home",
        "acceptance_rates": ""
    },
    {
        "name": "IROS 2025",
        "type": "notification",
        "deadline": "2025-06-30T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Hangzhou, China",
        "landmark": "Tokyo Tower",
        "link": "http://www.iros25.org/",
        "acceptance_rates": ""
    },
    {
        "name": "EMNLP (Industry Track) 2025",
        "type": "Submission",
        "deadline": "2025-07-04T23:59:59Z",
        "desc": "The annual Conference on Empirical Methods in Natural Language Processing (Industry Track)",
        "location": "Suzhou, China",
        "landmark": "",
        "link": "https://2025.emnlp.org/",
        "acceptance_rates": ""
    },
    {
        "name": "EMNLP (System Demonstrations Track) 2025",
        "type": "paper",
        "deadline": "2025-07-04T23:59:59Z",
        "desc": "The annual Conference on Empirical Methods in Natural Language Processing (System Demonstrations Track)",
        "location": "Suzhou, China",
        "landmark": "",
        "link": "https://2025.emnlp.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2025",
        "type": "notification",
        "deadline": "2025-07-10T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "registration",
        "deadline": "2025-07-11T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "submission",
        "deadline": "2025-07-18T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "supplementary",
        "deadline": "2025-07-18T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "AAAI 2026",
        "type": "abstract",
        "deadline": "2025-07-25T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "IJCNLP & AACL 2025",
        "type": "Submission",
        "deadline": "2025-07-28T23:59:59Z",
        "desc": "International Joint Conference on Natural Language Processing & Asia-Pacific Chapter of the Association for Computational Linguistics",
        "location": "Mumbai, India",
        "landmark": "",
        "link": "https://2025.aaclnet.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IROS 2025",
        "type": "camera_ready",
        "deadline": "2025-07-31T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Hangzhou, China",
        "landmark": "Tokyo Tower",
        "link": "http://www.iros25.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAAI 2026",
        "type": "paper",
        "deadline": "2025-08-01T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "CIKM 2025",
        "type": "notification",
        "deadline": "2025-08-04T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": "",
        "link": "https://cikm2025.org/",
        "acceptance_rates": "'21: 21.7% | '20: 21.0% | '19: 19.4%"
    },
    {
        "name": "AAAI 2026",
        "type": "supplementary",
        "deadline": "2025-08-04T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "WSDM 2026",
        "type": "abstract",
        "deadline": "2025-08-07T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": "",
        "link": "https://wsdm-conference.org/2026/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "WSDM 2026",
        "type": "paper",
        "deadline": "2025-08-14T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": "",
        "link": "https://wsdm-conference.org/2026/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "ICOMP 2025",
        "type": "abstract",
        "deadline": "2025-08-15T23:59:59Z",
        "desc": "International Conference on Computational Optimization",
        "location": "Abu Dhabi, UAE",
        "landmark": "",
        "link": "https://icomp.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "ICOMP 2025",
        "type": "paper",
        "deadline": "2025-08-24T23:59:59Z",
        "desc": "International Conference on Computational Optimization",
        "location": "Abu Dhabi, UAE",
        "landmark": "",
        "link": "https://icomp.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDM 2025",
        "type": "notification",
        "deadline": "2025-08-25T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Washington DC, USA",
        "landmark": "",
        "link": "https://www3.cs.stonybrook.edu/~icdm2025/index.html",
        "acceptance_rates": "'21: 9.9% | '20: 9.8% | '19: 9.1%"
    },
    {
        "name": "ECAI 2025",
        "type": "camera_ready",
        "deadline": "2025-08-26T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "CIKM 2025",
        "type": "camera_ready",
        "deadline": "2025-08-27T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": "",
        "link": "https://cikm2025.org/",
        "acceptance_rates": "'21: 21.7% | '20: 21.0% | '19: 19.4%"
    },
    {
        "name": "ECAI 2025",
        "type": "registration",
        "deadline": "2025-09-03T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": "",
        "link": "https://ecai2025.org/deadlines/",
        "acceptance_rates": ""
    },
    {
        "name": "CHI 2026",
        "type": "abstract",
        "deadline": "2025-09-04T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": "",
        "link": "https://chi2026.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "review_release",
        "deadline": "2025-09-05T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "CHI 2026",
        "type": "paper",
        "deadline": "2025-09-11T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": "",
        "link": "https://chi2026.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "registration",
        "deadline": "2025-09-12T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "AAAI 2026",
        "type": "notification",
        "deadline": "2025-09-15T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "ICRA 2026",
        "type": "submission",
        "deadline": "2025-09-15T23:59:59Z",
        "desc": "International Conference on Robotics and Automation",
        "location": "Vienna, Austria",
        "landmark": "London Eye",
        "link": "https://2026.ieee-icra.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICASSP 2025",
        "type": "submission",
        "deadline": "2025-09-18T08:59:59Z",
        "desc": "International Conference on Acoustics, Speech and Signal Processing",
        "location": "Hyderabad, India",
        "landmark": "",
        "link": "https://2025.ieeeicassp.org/",
        "acceptance_rates": "'24: 45.0% | '23: 45.1% | '22: 45.0%"
    },
    {
        "name": "ICASSP 2026",
        "type": "submission",
        "deadline": "2025-09-18T08:59:59Z",
        "desc": "International Conference on Acoustics, Speech and Signal Processing",
        "location": "Barcelona, Spain",
        "landmark": "",
        "link": "https://2026.ieeeicassp.org",
        "acceptance_rates": "'24: 45.0% | '23: 45.1% | '22: 45.0%"
    },
    {
        "name": "WSDM 2026",
        "type": "abstract",
        "deadline": "2025-09-18T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": "",
        "link": "https://wsdm-conference.org/2026/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "NeurIPS 2025",
        "type": "notification",
        "deadline": "2025-09-18T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center",
        "link": "https://neurips.cc/",
        "acceptance_rates": "'25: 24.5% | '24: 25.8%"
    },
    {
        "name": "ICLR 2026",
        "type": "abstract",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2026",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "WACV 2026",
        "type": "rebuttal_and_revision",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "submission",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "supplementary",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "ICOMP 2025",
        "type": "notification",
        "deadline": "2025-09-22T23:59:59Z",
        "desc": "International Conference on Computational Optimization",
        "location": "Abu Dhabi, UAE",
        "landmark": "",
        "link": "https://icomp.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "ICLR 2026",
        "type": "submission",
        "deadline": "2025-09-24T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2026",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "WSDM 2026",
        "type": "paper",
        "deadline": "2025-09-25T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": "",
        "link": "https://wsdm-conference.org/2026/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "AISTATS 2026",
        "type": "abstract",
        "deadline": "2025-09-25T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules",
        "link": "https://virtual.aistats.org/Conferences/2026",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "FG 2026",
        "type": "abstract",
        "deadline": "2025-09-25T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDM 2025",
        "type": "camera_ready",
        "deadline": "2025-09-25T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Washington DC, USA",
        "landmark": "",
        "link": "https://www3.cs.stonybrook.edu/~icdm2025/index.html",
        "acceptance_rates": "'21: 9.9% | '20: 9.8% | '19: 9.1%"
    },
    {
        "name": "WWW 2026",
        "type": "abstract",
        "deadline": "2025-09-30T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": "",
        "link": "https://www2026.thewebconf.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "abstract",
        "deadline": "2025-10-01T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://cyprusconferences.org/aamas2026/",
        "acceptance_rates": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "paper",
        "deadline": "2025-10-02T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules",
        "link": "https://virtual.aistats.org/Conferences/2026",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "ALT 2026",
        "type": "paper",
        "deadline": "2025-10-02T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": "",
        "link": "https://algorithmiclearningtheory.org/alt2026/",
        "acceptance_rates": ""
    },
    {
        "name": "IUI 2026",
        "type": "abstract",
        "deadline": "2025-10-03T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://iui.acm.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "FG 2026",
        "type": "submission",
        "deadline": "2025-10-06T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAAI 2026",
        "type": "rebuttal_start",
        "deadline": "2025-10-07T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "WWW 2026",
        "type": "submission",
        "deadline": "2025-10-07T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": "",
        "link": "https://www2026.thewebconf.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "paper",
        "deadline": "2025-10-08T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://cyprusconferences.org/aamas2026/",
        "acceptance_rates": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "supplementary",
        "deadline": "2025-10-09T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules",
        "link": "https://virtual.aistats.org/Conferences/2026",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "IUI 2026",
        "type": "paper",
        "deadline": "2025-10-10T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://iui.acm.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "AAAI 2026",
        "type": "rebuttal_end",
        "deadline": "2025-10-13T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "NeurIPS 2025",
        "type": "camera_ready",
        "deadline": "2025-10-23T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center",
        "link": "https://neurips.cc/",
        "acceptance_rates": "'25: 24.5% | '24: 25.8%"
    },
    {
        "name": "WSDM 2026",
        "type": "notification",
        "deadline": "2025-10-23T23:59:59Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": "",
        "link": "https://wsdm-conference.org/2026/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "LREC 2026",
        "type": "submission",
        "deadline": "2025-10-24T23:59:59Z",
        "desc": "Language Resources and Evaluation Conference",
        "location": "Palma, Mallorca, Spain",
        "landmark": "",
        "link": "https://lrec2026.info/",
        "acceptance_rates": ""
    },
    {
        "name": "NLBSE 2026",
        "type": "submission",
        "deadline": "2025-11-03T23:59:59Z",
        "desc": "The 5th International Workshop on Natural Language-based Software Engineering",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "",
        "link": "https://nlbse2026.github.io/",
        "acceptance_rates": ""
    },
    {
        "name": "CHI 2026",
        "type": "review_release",
        "deadline": "2025-11-04T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": "",
        "link": "https://chi2026.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "notification",
        "deadline": "2025-11-06T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "notification",
        "deadline": "2025-11-06T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "CVPR 2026",
        "type": "abstract",
        "deadline": "2025-11-07T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "AAAI 2026",
        "type": "notification",
        "deadline": "2025-11-08T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "ICLR 2026",
        "type": "review_release",
        "deadline": "2025-11-11T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2026",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "AAAI 2026",
        "type": "camera_ready",
        "deadline": "2025-11-13T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands",
        "link": "https://aaai.org/conference/aaai/aaai-26/",
        "acceptance_rates": "'25: 23.4% | '24: 23.75% | '23: 19.6%"
    },
    {
        "name": "CVPR 2026",
        "type": "paper",
        "deadline": "2025-11-13T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "ALT 2026",
        "type": "rebuttal_start",
        "deadline": "2025-11-17T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": "",
        "link": "https://algorithmiclearningtheory.org/alt2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ESANN 2026",
        "type": "paper",
        "deadline": "2025-11-19T23:59:59Z",
        "desc": "European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning",
        "location": "Bruges, Belgium",
        "landmark": "",
        "link": "https://www.esann.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CVPR 2026",
        "type": "supplementary",
        "deadline": "2025-11-20T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "AAMAS 2026",
        "type": "rebuttal_start",
        "deadline": "2025-11-21T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://cyprusconferences.org/aamas2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ALT 2026",
        "type": "rebuttal_end",
        "deadline": "2025-11-23T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": "",
        "link": "https://algorithmiclearningtheory.org/alt2026/",
        "acceptance_rates": ""
    },
    {
        "name": "WWW 2026",
        "type": "rebuttal_start",
        "deadline": "2025-11-24T00:00:00Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": "",
        "link": "https://www2026.thewebconf.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "rebuttal_end",
        "deadline": "2025-11-25T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://cyprusconferences.org/aamas2026/",
        "acceptance_rates": ""
    },
    {
        "name": "WSDM 2026",
        "type": "notification",
        "deadline": "2025-11-27T23:59:59Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": "",
        "link": "https://wsdm-conference.org/2026/",
        "acceptance_rates": "'23: 17.8% | '22: 15.8% | '21: 18.6%"
    },
    {
        "name": "NLBSE 2026",
        "type": "notification",
        "deadline": "2025-12-01T23:59:59Z",
        "desc": "The 5th International Workshop on Natural Language-based Software Engineering",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "",
        "link": "https://nlbse2026.github.io/",
        "acceptance_rates": ""
    },
    {
        "name": "WWW 2026",
        "type": "rebuttal_end",
        "deadline": "2025-12-01T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": "",
        "link": "https://www2026.thewebconf.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICLR 2026",
        "type": "rebuttal_end",
        "deadline": "2025-12-03T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2026",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "CHI 2026",
        "type": "rebuttal_and_revision",
        "deadline": "2025-12-04T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": "",
        "link": "https://chi2026.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CPAL 2026",
        "type": "abstract",
        "deadline": "2025-12-10T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "T\u00fcbingen, Germany",
        "landmark": "",
        "link": "https://cpal.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "FG 2026",
        "type": "notification",
        "deadline": "2025-12-11T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CPAL 2026",
        "type": "submission",
        "deadline": "2025-12-12T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "T\u00fcbingen, Germany",
        "landmark": "",
        "link": "https://cpal.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "IUI 2026",
        "type": "notification",
        "deadline": "2025-12-12T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://iui.acm.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "CPAL 2026",
        "type": "submission",
        "deadline": "2025-12-15T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "T\u00fcbingen, Germany",
        "landmark": "",
        "link": "https://cpal.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "ALT 2026",
        "type": "notification",
        "deadline": "2025-12-18T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": "",
        "link": "https://algorithmiclearningtheory.org/alt2026/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "notification",
        "deadline": "2025-12-22T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://cyprusconferences.org/aamas2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ACL 2026",
        "type": "paper",
        "deadline": "2026-01-05T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park",
        "link": "https://2026.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "FAccT 2026",
        "type": "abstract",
        "deadline": "2026-01-08T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://facctconference.org/2026/index.html",
        "acceptance_rates": ""
    },
    {
        "name": "FG 2026",
        "type": "abstract",
        "deadline": "2026-01-09T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "WACV 2026",
        "type": "camera_ready",
        "deadline": "2026-01-10T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": "",
        "link": "https://wacv.thecvf.com/",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2026",
        "type": "abstract",
        "deadline": "2026-01-12T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "abstract",
        "deadline": "2026-01-12T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-13T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-13T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "FAccT 2026",
        "type": "submission",
        "deadline": "2026-01-13T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://facctconference.org/2026/index.html",
        "acceptance_rates": ""
    },
    {
        "name": "WWW 2026",
        "type": "notification",
        "deadline": "2026-01-13T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": "",
        "link": "https://www2026.thewebconf.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-15T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CHI 2026",
        "type": "notification",
        "deadline": "2026-01-15T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": "",
        "link": "https://chi2026.acm.org/",
        "acceptance_rates": ""
    },
    {
        "name": "FG 2026",
        "type": "submission",
        "deadline": "2026-01-15T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGIR 2026",
        "type": "abstract",
        "deadline": "2026-01-15T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": "",
        "link": "https://sigir2026.org/en-AU",
        "acceptance_rates": "'22: 20.3% | '21: 21.0% | '20: 26.5%"
    },
    {
        "name": "ECAI 2026",
        "type": "paper",
        "deadline": "2026-01-19T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "paper",
        "deadline": "2026-01-19T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "paper",
        "deadline": "2026-01-22T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "notification",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules",
        "link": "https://virtual.aistats.org/Conferences/2026",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "CVPR 2026",
        "type": "review_release",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "CVPR 2026",
        "type": "rebuttal_start",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "ICLR 2026",
        "type": "notification",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer",
        "link": "https://iclr.cc/Conferences/2026",
        "acceptance_rates": "'25: 32.1% | '24: 30.8% | '23: 32.0%"
    },
    {
        "name": "SIGIR 2026",
        "type": "submission",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": "",
        "link": "https://sigir2026.org/en-AU",
        "acceptance_rates": "'22: 20.3% | '21: 21.0% | '20: 26.5%"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-23T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ESANN 2026",
        "type": "notification",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning",
        "location": "Bruges, Belgium",
        "landmark": "",
        "link": "https://www.esann.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2026",
        "type": "abstract",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Seoul, South Korea",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "IUI 2026",
        "type": "camera_ready",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://iui.acm.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "IUI 2026",
        "type": "registration",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://iui.acm.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "RSS 2026",
        "type": "abstract",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "BIS 2026",
        "type": "submission",
        "deadline": "2026-01-25T23:59:59Z",
        "desc": "International Conference on Business Information Systems",
        "location": "Prague, Czech Republic",
        "landmark": "",
        "link": "https://bisconf.org/2026",
        "acceptance_rates": ""
    },
    {
        "name": "WWW 2026",
        "type": "camera_ready",
        "deadline": "2026-01-25T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": "",
        "link": "https://www2026.thewebconf.org/",
        "acceptance_rates": ""
    },
    {
        "name": "NLBSE 2026",
        "type": "camera_ready",
        "deadline": "2026-01-26T23:59:59Z",
        "desc": "The 5th International Workshop on Natural Language-based Software Engineering",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "",
        "link": "https://nlbse2026.github.io/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-27T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-27T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICML 2026",
        "type": "paper",
        "deadline": "2026-01-28T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Seoul, South Korea",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "CVPR 2026",
        "type": "rebuttal_end",
        "deadline": "2026-01-29T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "RSS 2026",
        "type": "paper",
        "deadline": "2026-01-30T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "camera_ready",
        "deadline": "2026-01-31T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules",
        "link": "https://virtual.aistats.org/Conferences/2026",
        "acceptance_rates": "'25: 31.3% | '24: 27.6% | '23: 29.4%"
    },
    {
        "name": "CEC 2026",
        "type": "paper",
        "deadline": "2026-01-31T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Maastricht, Netherlands",
        "landmark": "",
        "link": "https://attend.ieee.org/wcci-2026/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCNN 2026",
        "type": "submission",
        "deadline": "2026-01-31T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Maastricht, Netherlands",
        "landmark": "",
        "link": "https://attend.ieee.org/wcci-2026/",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2026",
        "type": "abstract",
        "deadline": "2026-02-01T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2026.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "MathAI 2026",
        "type": "abstract",
        "deadline": "2026-02-01T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": "",
        "link": "https://mathai.club",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2026",
        "type": "abstract",
        "deadline": "2026-02-02T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2026",
        "type": "paper",
        "deadline": "2026-02-04T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CHIL 2026",
        "type": "paper",
        "deadline": "2026-02-04T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": "",
        "link": "https://chil.ahli.cc/submit/call-for-papers/",
        "acceptance_rates": ""
    },
    {
        "name": "COLT 2026",
        "type": "submission",
        "deadline": "2026-02-04T23:59:59Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park",
        "link": "https://learningtheory.org/colt2026/",
        "acceptance_rates": "'20: 30.9% | '19: 30.0% | '18: 27.2%"
    },
    {
        "name": "Eurographics 2026",
        "type": "notification",
        "deadline": "2026-02-06T23:59:59Z",
        "desc": "The 47th Annual Conference of the European Association for Computer Graphics",
        "location": "Aachen, Germany",
        "landmark": "",
        "link": "https://eg2026.github.io/",
        "acceptance_rates": ""
    },
    {
        "name": "RSS 2026",
        "type": "supplementary",
        "deadline": "2026-02-06T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2026",
        "type": "paper",
        "deadline": "2026-02-08T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2026.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-02-10T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-02-10T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "camera_ready",
        "deadline": "2026-02-11T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": "",
        "link": "https://cyprusconferences.org/aamas2026/",
        "acceptance_rates": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "abstract",
        "deadline": "2026-02-12T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque",
        "link": "https://conferences.miccai.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "abstract",
        "deadline": "2026-02-13T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://icdar2026.org/",
        "acceptance_rates": ""
    },
    {
        "name": "LREC 2026",
        "type": "notification",
        "deadline": "2026-02-13T23:59:59Z",
        "desc": "Language Resources and Evaluation Conference",
        "location": "Palma, Mallorca, Spain",
        "landmark": "",
        "link": "https://lrec2026.info/",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "submission",
        "deadline": "2026-02-14T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "CoNLL 2026",
        "type": "paper",
        "deadline": "2026-02-19T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "San Diego, USA",
        "landmark": "",
        "link": "https://conll.org/",
        "acceptance_rates": ""
    },
    {
        "name": "MathAI 2026",
        "type": "paper",
        "deadline": "2026-02-19T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": "",
        "link": "https://mathai.club",
        "acceptance_rates": ""
    },
    {
        "name": "CVPR 2026",
        "type": "notification",
        "deadline": "2026-02-20T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre",
        "link": "https://cvpr.thecvf.com/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 22.1% | '24: 23.6% | '23: 25.8%"
    },
    {
        "name": "Eurographics 2026",
        "type": "camera_ready",
        "deadline": "2026-02-20T23:59:59Z",
        "desc": "The 47th Annual Conference of the European Association for Computer Graphics",
        "location": "Aachen, Germany",
        "landmark": "",
        "link": "https://eg2026.github.io/",
        "acceptance_rates": ""
    },
    {
        "name": "FAccT 2026",
        "type": "rebuttal_start",
        "deadline": "2026-02-24T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://facctconference.org/2026/index.html",
        "acceptance_rates": ""
    },
    {
        "name": "Interspeech 2026",
        "type": "submission",
        "deadline": "2026-02-25T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://interspeech2026.org",
        "acceptance_rates": ""
    },
    {
        "name": "UAI 2026",
        "type": "Submission",
        "deadline": "2026-02-25T23:59:59Z",
        "desc": "Conference on Uncertainty in Artificial Intelligence",
        "location": "Amsterdam, Netherlands",
        "landmark": "Rijksmuseum",
        "link": "https://www.auai.org/uai2026/",
        "acceptance_rates": "'25: 30.7% | '24: 26.9% | '23: 31.2%"
    },
    {
        "name": "ECCV 2026",
        "type": "registration",
        "deadline": "2026-02-26T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "MICCAI 2026",
        "type": "paper",
        "deadline": "2026-02-26T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque",
        "link": "https://conferences.miccai.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "paper",
        "deadline": "2026-02-27T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://icdar2026.org/",
        "acceptance_rates": ""
    },
    {
        "name": "RLC 2026",
        "type": "abstract",
        "deadline": "2026-03-02T12:00:00Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://rl-conference.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "FAccT 2026",
        "type": "notification",
        "deadline": "2026-03-02T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://facctconference.org/2026/index.html",
        "acceptance_rates": ""
    },
    {
        "name": "IROS 2026",
        "type": "paper",
        "deadline": "2026-03-02T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower",
        "link": "https://2026.ieee-iros.org/",
        "acceptance_rates": ""
    },
    {
        "name": "BIS 2026",
        "type": "notification",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "International Conference on Business Information Systems",
        "location": "Prague, Czech Republic",
        "landmark": "",
        "link": "https://bisconf.org/2026",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2026",
        "type": "notification",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "notification",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "Interspeech 2026",
        "type": "supplementary",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://interspeech2026.org",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "paper",
        "deadline": "2026-03-05T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "IROS 2026",
        "type": "paper",
        "deadline": "2026-03-05T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower",
        "link": "https://2026.ieee-iros.org/",
        "acceptance_rates": ""
    },
    {
        "name": "RLC 2026",
        "type": "paper",
        "deadline": "2026-03-06T12:00:00Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://rl-conference.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "LREC 2026",
        "type": "camera_ready",
        "deadline": "2026-03-06T23:59:59Z",
        "desc": "Language Resources and Evaluation Conference",
        "location": "Palma, Mallorca, Spain",
        "landmark": "",
        "link": "https://lrec2026.info/",
        "acceptance_rates": ""
    },
    {
        "name": "CHIL 2026",
        "type": "review_release",
        "deadline": "2026-03-10T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": "",
        "link": "https://chil.ahli.cc/submit/call-for-papers/",
        "acceptance_rates": ""
    },
    {
        "name": "MathAI 2026",
        "type": "notification",
        "deadline": "2026-03-10T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": "",
        "link": "https://mathai.club",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "supplementary",
        "deadline": "2026-03-12T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "ACL 2026",
        "type": "commitment_deadline",
        "deadline": "2026-03-14T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park",
        "link": "https://2026.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "CEC 2026",
        "type": "notification",
        "deadline": "2026-03-15T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Maastricht, Netherlands",
        "landmark": "",
        "link": "https://attend.ieee.org/wcci-2026/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCNN 2026",
        "type": "notification",
        "deadline": "2026-03-15T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Maastricht, Netherlands",
        "landmark": "",
        "link": "https://attend.ieee.org/wcci-2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ICANN 2026",
        "type": "abstract",
        "deadline": "2026-03-16T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": "",
        "link": "https://e-nns.org/icann2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ICANN 2026",
        "type": "submission",
        "deadline": "2026-03-16T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": "",
        "link": "https://e-nns.org/icann2026/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2026",
        "type": "notification",
        "deadline": "2026-03-16T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-03-17T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CHIL 2026",
        "type": "rebuttal_end",
        "deadline": "2026-03-24T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": "",
        "link": "https://chil.ahli.cc/submit/call-for-papers/",
        "acceptance_rates": ""
    },
    {
        "name": "BIS 2026",
        "type": "camera_ready",
        "deadline": "2026-03-25T23:59:59Z",
        "desc": "International Conference on Business Information Systems",
        "location": "Prague, Czech Republic",
        "landmark": "",
        "link": "https://bisconf.org/2026",
        "acceptance_rates": ""
    },
    {
        "name": "COLM 2026",
        "type": "abstract",
        "deadline": "2026-03-26T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "San Francisco, USA",
        "landmark": "",
        "link": "https://colmweb.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-03-26T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "RSS 2026",
        "type": "review_release",
        "deadline": "2026-03-27T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "RSS 2026",
        "type": "rebuttal_start",
        "deadline": "2026-03-27T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "COLM 2026",
        "type": "paper",
        "deadline": "2026-03-31T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "San Francisco, USA",
        "landmark": "",
        "link": "https://colmweb.org/",
        "acceptance_rates": ""
    },
    {
        "name": "FG 2026",
        "type": "notification",
        "deadline": "2026-04-02T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-04-02T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGIR 2026",
        "type": "notification",
        "deadline": "2026-04-02T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": "",
        "link": "https://sigir2026.org/en-AU",
        "acceptance_rates": "'22: 20.3% | '21: 21.0% | '20: 26.5%"
    },
    {
        "name": "COLT 2026",
        "type": "review_release",
        "deadline": "2026-04-03T00:00:00Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park",
        "link": "https://learningtheory.org/colt2026/",
        "acceptance_rates": "'20: 30.9% | '19: 30.0% | '18: 27.2%"
    },
    {
        "name": "Eurographics 2026",
        "type": "registration",
        "deadline": "2026-04-03T23:59:59Z",
        "desc": "The 47th Annual Conference of the European Association for Computer Graphics",
        "location": "Aachen, Germany",
        "landmark": "",
        "link": "https://eg2026.github.io/",
        "acceptance_rates": ""
    },
    {
        "name": "RSS 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-03T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "ACL 2026",
        "type": "notification",
        "deadline": "2026-04-04T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park",
        "link": "https://2026.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "KDD 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-04T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2026.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "IJCAI 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-07T00:00:00Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-07T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-07T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-07T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "FAccT 2026",
        "type": "notification",
        "deadline": "2026-04-08T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://facctconference.org/2026/index.html",
        "acceptance_rates": ""
    },
    {
        "name": "CHIL 2026",
        "type": "notification",
        "deadline": "2026-04-09T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": "",
        "link": "https://chil.ahli.cc/submit/call-for-papers/",
        "acceptance_rates": ""
    },
    {
        "name": "COLT 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-10T00:00:00Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park",
        "link": "https://learningtheory.org/colt2026/",
        "acceptance_rates": "'20: 30.9% | '19: 30.0% | '18: 27.2%"
    },
    {
        "name": "ECAI 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-10T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-10T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "SGP 2026",
        "type": "abstract",
        "deadline": "2026-04-13T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SGP 2026",
        "type": "paper",
        "deadline": "2026-04-15T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CEC 2026",
        "type": "camera_ready",
        "deadline": "2026-04-15T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Maastricht, Netherlands",
        "landmark": "",
        "link": "https://attend.ieee.org/wcci-2026/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCNN 2026",
        "type": "camera_ready",
        "deadline": "2026-04-15T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Maastricht, Netherlands",
        "landmark": "",
        "link": "https://attend.ieee.org/wcci-2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "review_release",
        "deadline": "2026-04-17T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://icdar2026.org/",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-18T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2026.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "ACL 2026",
        "type": "camera_ready",
        "deadline": "2026-04-19T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park",
        "link": "https://2026.aclweb.org/",
        "acceptance_rates": "'25: 20.3% | '24: 22.1% | '23: 18.4%"
    },
    {
        "name": "COLT 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-20T23:59:59Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park",
        "link": "https://learningtheory.org/colt2026/",
        "acceptance_rates": "'20: 30.9% | '19: 30.0% | '18: 27.2%"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-21T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-21T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-21T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center",
        "link": "https://s2026.siggraph.org/",
        "acceptance_rates": ""
    },
    {
        "name": "CoNLL 2026",
        "type": "notification",
        "deadline": "2026-04-21T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "San Diego, USA",
        "landmark": "",
        "link": "https://conll.org/",
        "acceptance_rates": ""
    },
    {
        "name": "FG 2026",
        "type": "camera_ready",
        "deadline": "2026-04-21T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": "",
        "link": "https://fg2026.ieee-biometrics.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-24T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://icdar2026.org/",
        "acceptance_rates": ""
    },
    {
        "name": "Interspeech 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-24T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://interspeech2026.org",
        "acceptance_rates": ""
    },
    {
        "name": "RSS 2026",
        "type": "notification",
        "deadline": "2026-04-27T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://roboticsconference.org",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2026",
        "type": "notification",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "notification",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "SIGIR 2026",
        "type": "camera_ready",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": "",
        "link": "https://sigir2026.org/en-AU",
        "acceptance_rates": "'22: 20.3% | '21: 21.0% | '20: 26.5%"
    },
    {
        "name": "SIGIR 2026",
        "type": "registration",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": "",
        "link": "https://sigir2026.org/en-AU",
        "acceptance_rates": "'22: 20.3% | '21: 21.0% | '20: 26.5%"
    },
    {
        "name": "ICML 2026",
        "type": "notification",
        "deadline": "2026-04-30T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Seoul, South Korea",
        "landmark": "Convention Center",
        "link": "https://icml.cc/Conferences/2026/CallForPapers",
        "acceptance_rates": "'25: 26.9% | '24: 27.5% | '23: 27.9%"
    },
    {
        "name": "Interspeech 2026",
        "type": "rebuttal_end",
        "deadline": "2026-05-01T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://interspeech2026.org",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "review_release",
        "deadline": "2026-05-02T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "COLT 2026",
        "type": "notification",
        "deadline": "2026-05-04T00:00:00Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park",
        "link": "https://learningtheory.org/colt2026/",
        "acceptance_rates": "'20: 30.9% | '19: 30.0% | '18: 27.2%"
    },
    {
        "name": "MICCAI 2026",
        "type": "review_release",
        "deadline": "2026-05-07T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque",
        "link": "https://conferences.miccai.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "rebuttal_start",
        "deadline": "2026-05-07T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque",
        "link": "https://conferences.miccai.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "RLC 2026",
        "type": "notification",
        "deadline": "2026-05-08T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://rl-conference.cc/",
        "acceptance_rates": ""
    },
    {
        "name": "RuleML+RR 2026",
        "type": "abstract",
        "deadline": "2026-05-08T23:59:59Z",
        "desc": "International Joint Conference on Rules and Reasoning",
        "location": "Vilnius, Lithuania",
        "landmark": "",
        "link": "https://2026.declarativeai.net/events/ruleml-rr",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "rebuttal_end",
        "deadline": "2026-05-11T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "FAccT 2026",
        "type": "camera_ready",
        "deadline": "2026-05-11T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": "",
        "link": "https://facctconference.org/2026/index.html",
        "acceptance_rates": ""
    },
    {
        "name": "CoNLL 2026",
        "type": "camera_ready",
        "deadline": "2026-05-12T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "San Diego, USA",
        "landmark": "",
        "link": "https://conll.org/",
        "acceptance_rates": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "rebuttal_end",
        "deadline": "2026-05-14T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque",
        "link": "https://conferences.miccai.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ECAI 2026",
        "type": "camera_ready",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "notification",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://icdar2026.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "camera_ready",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower",
        "link": "https://2026.ijcai.org/",
        "acceptance_rates": "'24: 15.0% | '23: 14.1% | '22: 14.9%"
    },
    {
        "name": "RuleML+RR 2026",
        "type": "submission",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "International Joint Conference on Rules and Reasoning",
        "location": "Vilnius, Lithuania",
        "landmark": "",
        "link": "https://2026.declarativeai.net/events/ruleml-rr",
        "acceptance_rates": ""
    },
    {
        "name": "KDD 2026",
        "type": "notification",
        "deadline": "2026-05-16T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong",
        "link": "https://kdd2026.kdd.org/",
        "acceptance_rates": "'23: 22.1% | '22: 15.0% | '20: 16.9%"
    },
    {
        "name": "EMNLP 2026",
        "type": "paper",
        "deadline": "2026-05-19T23:59:59Z",
        "desc": "The annual Conference on Empirical Methods in Natural Language Processing",
        "location": "Budapest, Hungary",
        "landmark": "Parliament",
        "link": "https://2026.emnlp.org/",
        "acceptance_rates": "'25: 22.2% | '24: 23.1% | '23: 22.9%"
    },
    {
        "name": "SGP 2026",
        "type": "notification",
        "deadline": "2026-05-25T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICANN 2026",
        "type": "notification",
        "deadline": "2026-05-29T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": "",
        "link": "https://e-nns.org/icann2026/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDM 2026",
        "type": "abstract",
        "deadline": "2026-05-30T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Shenyang, China",
        "landmark": "",
        "link": "http://icdm2026.neu.edu.cn/",
        "acceptance_rates": "'21: 9.9% | '20: 9.8% | '19: 9.1%"
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-06-04T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "Interspeech 2026",
        "type": "notification",
        "deadline": "2026-06-05T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://interspeech2026.org",
        "acceptance_rates": ""
    },
    {
        "name": "ICDM 2026",
        "type": "paper",
        "deadline": "2026-06-06T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Shenyang, China",
        "landmark": "",
        "link": "http://icdm2026.neu.edu.cn/",
        "acceptance_rates": "'21: 9.9% | '20: 9.8% | '19: 9.1%"
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-06-11T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": "",
        "link": "https://sgp26.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "camera_ready",
        "deadline": "2026-06-15T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": "",
        "link": "https://icdar2026.org/",
        "acceptance_rates": ""
    },
    {
        "name": "IROS 2026",
        "type": "notification",
        "deadline": "2026-06-16T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower",
        "link": "https://2026.ieee-iros.org/",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "notification",
        "deadline": "2026-06-17T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "Interspeech 2026",
        "type": "camera_ready",
        "deadline": "2026-06-19T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": "",
        "link": "https://interspeech2026.org",
        "acceptance_rates": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "notification",
        "deadline": "2026-06-26T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque",
        "link": "https://conferences.miccai.org/2026/",
        "acceptance_rates": ""
    },
    {
        "name": "RuleML+RR 2026",
        "type": "notification",
        "deadline": "2026-06-26T23:59:59Z",
        "desc": "International Joint Conference on Rules and Reasoning",
        "location": "Vilnius, Lithuania",
        "landmark": "",
        "link": "https://2026.declarativeai.net/events/ruleml-rr",
        "acceptance_rates": ""
    },
    {
        "name": "ECCV 2026",
        "type": "camera_ready",
        "deadline": "2026-06-27T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso",
        "link": "https://eccv.ecva.net/Conferences/2026",
        "acceptance_rates": "'24: 27.9% | '20: 27.1% | '18: 31.8%"
    },
    {
        "name": "ICANN 2026",
        "type": "camera_ready",
        "deadline": "2026-06-29T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": "",
        "link": "https://e-nns.org/icann2026/",
        "acceptance_rates": ""
    },
    {
        "name": "IROS 2026",
        "type": "camera_ready",
        "deadline": "2026-07-10T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower",
        "link": "https://2026.ieee-iros.org/",
        "acceptance_rates": ""
    }
];