const conferences = [
    {
        "name": "ICRA 2025",
        "type": "Submission",
        "deadline": "2024-07-15T12:00:00Z",
        "desc": "IEEE International Conference on Robotics and Automation",
        "location": "Atlanta, USA",
        "landmark": "London Eye"
    },
    {
        "name": "WACV 2025",
        "type": "submission",
        "deadline": "2024-07-15T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, USA",
        "landmark": ""
    },
    {
        "name": "WSDM 2025",
        "type": "abstract",
        "deadline": "2024-08-07T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Hannover, Germany",
        "landmark": ""
    },
    {
        "name": "AAAI 2025",
        "type": "abstract",
        "deadline": "2024-08-07T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "WSDM 2025",
        "type": "paper",
        "deadline": "2024-08-14T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Hannover, Germany",
        "landmark": ""
    },
    {
        "name": "AAAI 2025",
        "type": "paper",
        "deadline": "2024-08-15T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "CHI 2025",
        "type": "abstract",
        "deadline": "2024-09-05T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Yokohama, Japan",
        "landmark": ""
    },
    {
        "name": "CHI 2025",
        "type": "paper",
        "deadline": "2024-09-12T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Yokohama, Japan",
        "landmark": ""
    },
    {
        "name": "COLING 2025",
        "type": "submission",
        "deadline": "2024-09-16T23:59:59Z",
        "desc": "International Conference on Computational Linguistics",
        "location": "Abu Dhabi, UAE",
        "landmark": ""
    },
    {
        "name": "ICLR 2025",
        "type": "abstract",
        "deadline": "2024-09-27T23:59:59Z",
        "desc": "International Conference on Learning Representations",
        "location": "Singapore, Singapore",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "ALT 2025",
        "type": "Submission",
        "deadline": "2024-10-01T09:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Milan, Italy",
        "landmark": ""
    },
    {
        "name": "ICLR 2025",
        "type": "submission",
        "deadline": "2024-10-01T23:59:59Z",
        "desc": "International Conference on Learning Representations",
        "location": "Singapore, Singapore",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "ECIR 2025",
        "type": "abstract",
        "deadline": "2024-10-02T23:59:59Z",
        "desc": "European Conference on Information Retrieval",
        "location": "Lucca, Tuscany",
        "landmark": ""
    },
    {
        "name": "AISTATS 2025",
        "type": "abstract",
        "deadline": "2024-10-03T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Mai Khao, Thailand",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "Eurographics 2025",
        "type": "Submission",
        "deadline": "2024-10-03T23:59:59Z",
        "desc": "The 46th Annual Conference of the European Association for Computer Graphics",
        "location": "London, UK",
        "landmark": ""
    },
    {
        "name": "AAMAS 2025",
        "type": "abstract",
        "deadline": "2024-10-09T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Detroit, United States",
        "landmark": ""
    },
    {
        "name": "ECIR 2025",
        "type": "paper",
        "deadline": "2024-10-09T23:59:59Z",
        "desc": "European Conference on Information Retrieval",
        "location": "Lucca, Tuscany",
        "landmark": ""
    },
    {
        "name": "AISTATS 2025",
        "type": "paper",
        "deadline": "2024-10-10T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Mai Khao, Thailand",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "NAACL 2025",
        "type": "Submission",
        "deadline": "2024-10-15T23:59:59Z",
        "desc": "The Annual Conference of the North American Chapter of the Association for Computational Linguistics",
        "location": "Albuquerque, New Mexico",
        "landmark": "Space Needle"
    },
    {
        "name": "AAMAS 2025",
        "type": "paper",
        "deadline": "2024-10-16T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Detroit, United States",
        "landmark": ""
    },
    {
        "name": "CVPR 2025",
        "type": "Submission",
        "deadline": "2024-11-14T23:59:00Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Nashville, Tennessee",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "ESANN 2025",
        "type": "paper",
        "deadline": "2024-11-20T00:00:00Z",
        "desc": "European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning",
        "location": "Bruges, Belgium",
        "landmark": ""
    },
    {
        "name": "CPAL 2025",
        "type": "submission",
        "deadline": "2024-11-25T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "Stanford, USA",
        "landmark": ""
    },
    {
        "name": "AAAI 2025",
        "type": "notification",
        "deadline": "2024-12-09T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "AAAI 2025",
        "type": "camera_ready",
        "deadline": "2024-12-19T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Philadelphia, Pennsylvania",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "CEC 2025",
        "type": "Submission",
        "deadline": "2025-01-15T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Hangzhou, China",
        "landmark": ""
    },
    {
        "name": "SIGGRAPH 2025",
        "type": "submission",
        "deadline": "2025-01-16T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "IJCAI 2025",
        "type": "abstract",
        "deadline": "2025-01-16T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Montreal, Canada",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "RSS 2025",
        "type": "abstract",
        "deadline": "2025-01-17T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Los Angeles, USA",
        "landmark": ""
    },
    {
        "name": "SIGGRAPH 2025",
        "type": "paper",
        "deadline": "2025-01-23T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "ICML 2025",
        "type": "abstract",
        "deadline": "2025-01-23T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "IJCAI 2025",
        "type": "paper",
        "deadline": "2025-01-23T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Montreal, Canada",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "RSS 2025",
        "type": "paper",
        "deadline": "2025-01-24T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Los Angeles, USA",
        "landmark": ""
    },
    {
        "name": "ICML 2025",
        "type": "paper",
        "deadline": "2025-01-30T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "IJCNN 2025",
        "type": "submission",
        "deadline": "2025-01-30T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Rome, Italy",
        "landmark": ""
    },
    {
        "name": "KDD 2025",
        "type": "abstract",
        "deadline": "2025-02-03T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "SGP 2025",
        "type": "abstract",
        "deadline": "2025-02-04T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "COLT 2025",
        "type": "submission",
        "deadline": "2025-02-06T16:59:59Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "Lyon, France",
        "landmark": "Balboa Park"
    },
    {
        "name": "SGP 2025",
        "type": "paper",
        "deadline": "2025-02-07T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "KDD 2025",
        "type": "paper",
        "deadline": "2025-02-10T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "UAI 2025",
        "type": "Submission",
        "deadline": "2025-02-10T23:59:59Z",
        "desc": "Conference on Uncertainty in Artificial Intelligence",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Rijksmuseum"
    },
    {
        "name": "MathAI 2025",
        "type": "abstract",
        "deadline": "2025-02-14T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": ""
    },
    {
        "name": "ACL 2025",
        "type": "paper",
        "deadline": "2025-02-15T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park"
    },
    {
        "name": "MathAI 2025",
        "type": "paper",
        "deadline": "2025-02-19T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": ""
    },
    {
        "name": "RLC 2025",
        "type": "abstract",
        "deadline": "2025-02-21T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Edmonton, Canada",
        "landmark": ""
    },
    {
        "name": "CoLLAs 2025",
        "type": "abstract",
        "deadline": "2025-02-26T23:59:59Z",
        "desc": "Conference on Lifelong Learning Agents",
        "location": "Philadelphia, USA",
        "landmark": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "abstract",
        "deadline": "2025-02-28T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": ""
    },
    {
        "name": "RLC 2025",
        "type": "paper",
        "deadline": "2025-02-28T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Edmonton, Canada",
        "landmark": ""
    },
    {
        "name": "IROS 2025",
        "type": "paper",
        "deadline": "2025-03-02T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Hangzhou, China",
        "landmark": "Tokyo Tower"
    },
    {
        "name": "CoLLAs 2025",
        "type": "paper",
        "deadline": "2025-03-03T23:59:59Z",
        "desc": "Conference on Lifelong Learning Agents",
        "location": "Philadelphia, USA",
        "landmark": ""
    },
    {
        "name": "ICCV 2025",
        "type": "abstract",
        "deadline": "2025-03-04T09:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower"
    },
    {
        "name": "ECML PKDD 2025",
        "type": "abstract",
        "deadline": "2025-03-07T23:59:59Z",
        "desc": "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases",
        "location": "Porto, Portugal",
        "landmark": ""
    },
    {
        "name": "ICCV 2025",
        "type": "paper",
        "deadline": "2025-03-08T09:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower"
    },
    {
        "name": "MathAI 2025",
        "type": "notification",
        "deadline": "2025-03-10T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": ""
    },
    {
        "name": "CoNLL 2025",
        "type": "paper",
        "deadline": "2025-03-14T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "ECML PKDD 2025",
        "type": "paper",
        "deadline": "2025-03-14T23:59:59Z",
        "desc": "European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases",
        "location": "Porto, Portugal",
        "landmark": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "paper",
        "deadline": "2025-03-14T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "notification",
        "deadline": "2025-03-15T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "supplementary",
        "deadline": "2025-03-19T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": ""
    },
    {
        "name": "KSEM 2025",
        "type": "submission",
        "deadline": "2025-03-20T23:59:59Z",
        "desc": "International Conference on Knowledge Science, Engineering and Management",
        "location": "Macao, China",
        "landmark": ""
    },
    {
        "name": "COLM 2025",
        "type": "abstract",
        "deadline": "2025-03-22T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "ICML 2025",
        "type": "review_release",
        "deadline": "2025-03-25T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "COLM 2025",
        "type": "paper",
        "deadline": "2025-03-28T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-03-29T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "ICANN 2025",
        "type": "submission",
        "deadline": "2025-03-29T23:59:59Z",
        "desc": "International Conference on Artificial Neural Networks",
        "location": "Kaunas, Lithuania",
        "landmark": ""
    },
    {
        "name": "ICML 2025",
        "type": "rebuttal_end",
        "deadline": "2025-03-31T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "IJCNN 2025",
        "type": "notification",
        "deadline": "2025-03-31T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Rome, Italy",
        "landmark": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "abstract",
        "deadline": "2025-04-04T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": ""
    },
    {
        "name": "KDD 2025",
        "type": "rebuttal_start",
        "deadline": "2025-04-04T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-04-05T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "abstract",
        "deadline": "2025-04-08T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "paper",
        "deadline": "2025-04-11T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "paper",
        "deadline": "2025-04-11T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": ""
    },
    {
        "name": "KDD 2025",
        "type": "rebuttal_end",
        "deadline": "2025-04-18T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "ACL 2025",
        "type": "commitment_deadline",
        "deadline": "2025-04-20T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park"
    },
    {
        "name": "IJCAI 2025",
        "type": "notification",
        "deadline": "2025-04-28T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Montreal, Canada",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "ECAI 2025",
        "type": "abstract",
        "deadline": "2025-04-29T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "CoRL 2025",
        "type": "Submission",
        "deadline": "2025-04-30T23:59:59Z",
        "desc": "The Conference on Robot Learning",
        "location": "Seoul, South Korea",
        "landmark": ""
    },
    {
        "name": "ICML 2025",
        "type": "notification",
        "deadline": "2025-05-01T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "IJCNN 2025",
        "type": "camera_ready",
        "deadline": "2025-05-01T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Rome, Italy",
        "landmark": ""
    },
    {
        "name": "ECAI 2025",
        "type": "paper",
        "deadline": "2025-05-06T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "ICCV 2025",
        "type": "review_release",
        "deadline": "2025-05-09T23:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower"
    },
    {
        "name": "RLC 2025",
        "type": "notification",
        "deadline": "2025-05-09T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Edmonton, Canada",
        "landmark": ""
    },
    {
        "name": "ICCV 2025",
        "type": "rebuttal_start",
        "deadline": "2025-05-10T00:00:00Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower"
    },
    {
        "name": "NeurIPS 2025",
        "type": "abstract",
        "deadline": "2025-05-11T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center"
    },
    {
        "name": "ACL 2025",
        "type": "notification",
        "deadline": "2025-05-15T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park"
    },
    {
        "name": "NeurIPS 2025",
        "type": "paper",
        "deadline": "2025-05-15T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center"
    },
    {
        "name": "CIKM 2025",
        "type": "abstract",
        "deadline": "2025-05-16T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "notification",
        "deadline": "2025-05-16T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "ICCV 2025",
        "type": "rebuttal_end",
        "deadline": "2025-05-16T23:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower"
    },
    {
        "name": "KDD 2025",
        "type": "notification",
        "deadline": "2025-05-16T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Toronto, Canada",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "NeurIPS 2025",
        "type": "supplementary",
        "deadline": "2025-05-22T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center"
    },
    {
        "name": "CIKM 2025",
        "type": "paper",
        "deadline": "2025-05-23T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": ""
    },
    {
        "name": "CoNLL 2025",
        "type": "notification",
        "deadline": "2025-05-23T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-05-30T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "ACL 2025",
        "type": "camera_ready",
        "deadline": "2025-05-30T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "Vienna, Austria",
        "landmark": "Balboa Park"
    },
    {
        "name": "KSEM 2025",
        "type": "notification",
        "deadline": "2025-05-30T23:59:59Z",
        "desc": "International Conference on Knowledge Science, Engineering and Management",
        "location": "Macao, China",
        "landmark": ""
    },
    {
        "name": "SGP 2025",
        "type": "camera_ready",
        "deadline": "2025-06-06T23:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bilbao, Spain",
        "landmark": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "notification",
        "deadline": "2025-06-06T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": ""
    },
    {
        "name": "ICDM 2025",
        "type": "paper",
        "deadline": "2025-06-06T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Washington DC, USA",
        "landmark": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "rebuttal_start",
        "deadline": "2025-06-09T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": ""
    },
    {
        "name": "ICML 2025",
        "type": "camera_ready",
        "deadline": "2025-06-09T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Vancouver, Canada",
        "landmark": "Convention Center"
    },
    {
        "name": "KSEM 2025",
        "type": "camera_ready",
        "deadline": "2025-06-15T23:59:59Z",
        "desc": "International Conference on Knowledge Science, Engineering and Management",
        "location": "Macao, China",
        "landmark": ""
    },
    {
        "name": "CoNLL 2025",
        "type": "camera_ready",
        "deadline": "2025-06-17T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "ACM MM 2025",
        "type": "rebuttal_end",
        "deadline": "2025-06-19T23:59:59Z",
        "desc": "ACM Multimedia",
        "location": "Dublin, Ireland",
        "landmark": ""
    },
    {
        "name": "ICCV 2025",
        "type": "notification",
        "deadline": "2025-06-20T23:59:59Z",
        "desc": "IEEE International Conference on Computer Vision",
        "location": "Honolulu, Hawaii",
        "landmark": "Eiffel Tower"
    },
    {
        "name": "ECAI 2025",
        "type": "rebuttal_start",
        "deadline": "2025-06-23T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "ECAI 2025",
        "type": "rebuttal_end",
        "deadline": "2025-06-25T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "ICDAR 2025",
        "type": "camera_ready",
        "deadline": "2025-06-27T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Wuhan, China",
        "landmark": ""
    },
    {
        "name": "IROS 2025",
        "type": "notification",
        "deadline": "2025-06-30T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Hangzhou, China",
        "landmark": "Tokyo Tower"
    },
    {
        "name": "EMNLP (Industry Track) 2025",
        "type": "Submission",
        "deadline": "2025-07-04T23:59:59Z",
        "desc": "The annual Conference on Empirical Methods in Natural Language Processing (Industry Track)",
        "location": "Suzhou, China",
        "landmark": ""
    },
    {
        "name": "EMNLP (System Demonstrations Track) 2025",
        "type": "paper",
        "deadline": "2025-07-04T23:59:59Z",
        "desc": "The annual Conference on Empirical Methods in Natural Language Processing (System Demonstrations Track)",
        "location": "Suzhou, China",
        "landmark": ""
    },
    {
        "name": "ECAI 2025",
        "type": "notification",
        "deadline": "2025-07-10T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "registration",
        "deadline": "2025-07-11T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "submission",
        "deadline": "2025-07-18T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "supplementary",
        "deadline": "2025-07-18T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "AAAI 2026",
        "type": "abstract",
        "deadline": "2025-07-25T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "IJCNLP & AACL 2025",
        "type": "Submission",
        "deadline": "2025-07-28T23:59:59Z",
        "desc": "International Joint Conference on Natural Language Processing & Asia-Pacific Chapter of the Association for Computational Linguistics",
        "location": "Mumbai, India",
        "landmark": ""
    },
    {
        "name": "IROS 2025",
        "type": "camera_ready",
        "deadline": "2025-07-31T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Hangzhou, China",
        "landmark": "Tokyo Tower"
    },
    {
        "name": "AAAI 2026",
        "type": "paper",
        "deadline": "2025-08-01T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "CIKM 2025",
        "type": "notification",
        "deadline": "2025-08-04T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": ""
    },
    {
        "name": "AAAI 2026",
        "type": "supplementary",
        "deadline": "2025-08-04T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "WSDM 2026",
        "type": "abstract",
        "deadline": "2025-08-07T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": ""
    },
    {
        "name": "WSDM 2026",
        "type": "paper",
        "deadline": "2025-08-14T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": ""
    },
    {
        "name": "ICOMP 2025",
        "type": "abstract",
        "deadline": "2025-08-15T23:59:59Z",
        "desc": "International Conference on Computational Optimization",
        "location": "Abu Dhabi, UAE",
        "landmark": ""
    },
    {
        "name": "ICOMP 2025",
        "type": "paper",
        "deadline": "2025-08-24T23:59:59Z",
        "desc": "International Conference on Computational Optimization",
        "location": "Abu Dhabi, UAE",
        "landmark": ""
    },
    {
        "name": "ICDM 2025",
        "type": "notification",
        "deadline": "2025-08-25T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Washington DC, USA",
        "landmark": ""
    },
    {
        "name": "ECAI 2025",
        "type": "camera_ready",
        "deadline": "2025-08-26T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "CIKM 2025",
        "type": "camera_ready",
        "deadline": "2025-08-27T23:59:00Z",
        "desc": "Conference on Information and Knowledge Management",
        "location": "Seoul, South Korea",
        "landmark": ""
    },
    {
        "name": "ECAI 2025",
        "type": "registration",
        "deadline": "2025-09-03T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bologna, Italy",
        "landmark": ""
    },
    {
        "name": "CHI 2026",
        "type": "abstract",
        "deadline": "2025-09-04T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "review_release",
        "deadline": "2025-09-05T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "CHI 2026",
        "type": "paper",
        "deadline": "2025-09-11T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "registration",
        "deadline": "2025-09-12T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "AAAI 2026",
        "type": "notification",
        "deadline": "2025-09-15T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "ICRA 2026",
        "type": "submission",
        "deadline": "2025-09-15T23:59:59Z",
        "desc": "International Conference on Robotics and Automation",
        "location": "Vienna, Austria",
        "landmark": "London Eye"
    },
    {
        "name": "ICASSP 2025",
        "type": "submission",
        "deadline": "2025-09-18T08:59:59Z",
        "desc": "International Conference on Acoustics, Speech and Signal Processing",
        "location": "Hyderabad, India",
        "landmark": ""
    },
    {
        "name": "ICASSP 2026",
        "type": "submission",
        "deadline": "2025-09-18T08:59:59Z",
        "desc": "International Conference on Acoustics, Speech and Signal Processing",
        "location": "Barcelona, Spain",
        "landmark": ""
    },
    {
        "name": "WSDM 2026",
        "type": "abstract",
        "deadline": "2025-09-18T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": ""
    },
    {
        "name": "NeurIPS 2025",
        "type": "notification",
        "deadline": "2025-09-18T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center"
    },
    {
        "name": "ICLR 2026",
        "type": "abstract",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "WACV 2026",
        "type": "rebuttal_and_revision",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "submission",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "supplementary",
        "deadline": "2025-09-19T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "ICOMP 2025",
        "type": "notification",
        "deadline": "2025-09-22T23:59:59Z",
        "desc": "International Conference on Computational Optimization",
        "location": "Abu Dhabi, UAE",
        "landmark": ""
    },
    {
        "name": "ICLR 2026",
        "type": "submission",
        "deadline": "2025-09-24T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "WSDM 2026",
        "type": "paper",
        "deadline": "2025-09-25T23:59:00Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "abstract",
        "deadline": "2025-09-25T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "FG 2026",
        "type": "abstract",
        "deadline": "2025-09-25T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "ICDM 2025",
        "type": "camera_ready",
        "deadline": "2025-09-25T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Washington DC, USA",
        "landmark": ""
    },
    {
        "name": "WWW 2026",
        "type": "abstract",
        "deadline": "2025-09-30T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "abstract",
        "deadline": "2025-10-01T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "paper",
        "deadline": "2025-10-02T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "ALT 2026",
        "type": "paper",
        "deadline": "2025-10-02T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": ""
    },
    {
        "name": "IUI 2026",
        "type": "abstract",
        "deadline": "2025-10-03T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "FG 2026",
        "type": "submission",
        "deadline": "2025-10-06T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "AAAI 2026",
        "type": "rebuttal_start",
        "deadline": "2025-10-07T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "WWW 2026",
        "type": "submission",
        "deadline": "2025-10-07T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "paper",
        "deadline": "2025-10-08T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "supplementary",
        "deadline": "2025-10-09T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "IUI 2026",
        "type": "paper",
        "deadline": "2025-10-10T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "AAAI 2026",
        "type": "rebuttal_end",
        "deadline": "2025-10-13T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "NeurIPS 2025",
        "type": "camera_ready",
        "deadline": "2025-10-23T23:59:59Z",
        "desc": "Conference on Neural Information Processing Systems",
        "location": "San Diego, USA",
        "landmark": "Convention Center"
    },
    {
        "name": "WSDM 2026",
        "type": "notification",
        "deadline": "2025-10-23T23:59:59Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": ""
    },
    {
        "name": "LREC 2026",
        "type": "submission",
        "deadline": "2025-10-24T23:59:59Z",
        "desc": "Language Resources and Evaluation Conference",
        "location": "Palma, Mallorca, Spain",
        "landmark": ""
    },
    {
        "name": "NLBSE 2026",
        "type": "submission",
        "deadline": "2025-11-03T23:59:59Z",
        "desc": "The 5th International Workshop on Natural Language-based Software Engineering",
        "location": "Rio de Janeiro, Brazil",
        "landmark": ""
    },
    {
        "name": "CHI 2026",
        "type": "review_release",
        "deadline": "2025-11-04T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "notification",
        "deadline": "2025-11-06T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "notification",
        "deadline": "2025-11-06T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "CVPR 2026",
        "type": "abstract",
        "deadline": "2025-11-07T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "AAAI 2026",
        "type": "notification",
        "deadline": "2025-11-08T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "ICLR 2026",
        "type": "review_release",
        "deadline": "2025-11-11T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "AAAI 2026",
        "type": "camera_ready",
        "deadline": "2025-11-13T23:59:59Z",
        "desc": "AAAI Conference on Artificial Intelligence",
        "location": "Singapore, Singapore",
        "landmark": "Marina Bay Sands"
    },
    {
        "name": "CVPR 2026",
        "type": "paper",
        "deadline": "2025-11-13T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "ALT 2026",
        "type": "rebuttal_start",
        "deadline": "2025-11-17T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": ""
    },
    {
        "name": "ESANN 2026",
        "type": "paper",
        "deadline": "2025-11-19T23:59:59Z",
        "desc": "European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning",
        "location": "Bruges, Belgium",
        "landmark": ""
    },
    {
        "name": "CVPR 2026",
        "type": "supplementary",
        "deadline": "2025-11-20T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "AAMAS 2026",
        "type": "rebuttal_start",
        "deadline": "2025-11-21T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "ALT 2026",
        "type": "rebuttal_end",
        "deadline": "2025-11-23T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": ""
    },
    {
        "name": "WWW 2026",
        "type": "rebuttal_start",
        "deadline": "2025-11-24T00:00:00Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "rebuttal_end",
        "deadline": "2025-11-25T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "WSDM 2026",
        "type": "notification",
        "deadline": "2025-11-27T23:59:59Z",
        "desc": "ACM International Conference on Web Search and Data Mining",
        "location": "Boise, United States",
        "landmark": ""
    },
    {
        "name": "NLBSE 2026",
        "type": "notification",
        "deadline": "2025-12-01T23:59:59Z",
        "desc": "The 5th International Workshop on Natural Language-based Software Engineering",
        "location": "Rio de Janeiro, Brazil",
        "landmark": ""
    },
    {
        "name": "WWW 2026",
        "type": "rebuttal_end",
        "deadline": "2025-12-01T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": ""
    },
    {
        "name": "ICLR 2026",
        "type": "rebuttal_end",
        "deadline": "2025-12-03T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "CHI 2026",
        "type": "rebuttal_and_revision",
        "deadline": "2025-12-04T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": ""
    },
    {
        "name": "CPAL 2026",
        "type": "abstract",
        "deadline": "2025-12-10T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "T\u00fcbingen, Germany",
        "landmark": ""
    },
    {
        "name": "FG 2026",
        "type": "notification",
        "deadline": "2025-12-11T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "CPAL 2026",
        "type": "submission",
        "deadline": "2025-12-12T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "T\u00fcbingen, Germany",
        "landmark": ""
    },
    {
        "name": "IUI 2026",
        "type": "notification",
        "deadline": "2025-12-12T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "CPAL 2026",
        "type": "submission",
        "deadline": "2025-12-15T23:59:59Z",
        "desc": "The Conference on Parsimony and Learning",
        "location": "T\u00fcbingen, Germany",
        "landmark": ""
    },
    {
        "name": "ALT 2026",
        "type": "notification",
        "deadline": "2025-12-18T23:59:59Z",
        "desc": "International Conference on Algorithmic Learning Theory",
        "location": "Toronto, Canada",
        "landmark": ""
    },
    {
        "name": "AAMAS 2026",
        "type": "notification",
        "deadline": "2025-12-22T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "ACL 2026",
        "type": "paper",
        "deadline": "2026-01-05T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park"
    },
    {
        "name": "FAccT 2026",
        "type": "abstract",
        "deadline": "2026-01-08T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "FG 2026",
        "type": "abstract",
        "deadline": "2026-01-09T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "WACV 2026",
        "type": "camera_ready",
        "deadline": "2026-01-10T23:59:59Z",
        "desc": "IEEE/CVF Winter Conference on Applications of Computer Vision",
        "location": "Tucson, Arizona, USA",
        "landmark": ""
    },
    {
        "name": "ECAI 2026",
        "type": "abstract",
        "deadline": "2026-01-12T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "abstract",
        "deadline": "2026-01-12T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-13T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-13T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "FAccT 2026",
        "type": "submission",
        "deadline": "2026-01-13T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "WWW 2026",
        "type": "notification",
        "deadline": "2026-01-13T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-15T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "CHI 2026",
        "type": "notification",
        "deadline": "2026-01-15T23:59:59Z",
        "desc": "The ACM Conference on Human Factors in Computing Systems",
        "location": "Barcelona, Spain",
        "landmark": ""
    },
    {
        "name": "FG 2026",
        "type": "submission",
        "deadline": "2026-01-15T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "SIGIR 2026",
        "type": "abstract",
        "deadline": "2026-01-15T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": ""
    },
    {
        "name": "ECAI 2026",
        "type": "paper",
        "deadline": "2026-01-19T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "paper",
        "deadline": "2026-01-19T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "paper",
        "deadline": "2026-01-22T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "AISTATS 2026",
        "type": "notification",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "CVPR 2026",
        "type": "review_release",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "CVPR 2026",
        "type": "rebuttal_start",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "ICLR 2026",
        "type": "notification",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "The Fourteenth International Conference on Learning Representations",
        "location": "Rio de Janeiro, Brazil",
        "landmark": "Christ the Redeemer"
    },
    {
        "name": "SIGIR 2026",
        "type": "submission",
        "deadline": "2026-01-22T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-23T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "ESANN 2026",
        "type": "notification",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning",
        "location": "Bruges, Belgium",
        "landmark": ""
    },
    {
        "name": "ICML 2026",
        "type": "abstract",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Seoul, South Korea",
        "landmark": "Convention Center"
    },
    {
        "name": "IUI 2026",
        "type": "camera_ready",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "IUI 2026",
        "type": "registration",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "ACM Conference on Intelligent User Interfaces",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "RSS 2026",
        "type": "abstract",
        "deadline": "2026-01-23T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "BIS 2026",
        "type": "submission",
        "deadline": "2026-01-25T23:59:59Z",
        "desc": "International Conference on Business Information Systems",
        "location": "Prague, Czech Republic",
        "landmark": ""
    },
    {
        "name": "WWW 2026",
        "type": "camera_ready",
        "deadline": "2026-01-25T23:59:59Z",
        "desc": "The Web Conference",
        "location": "Dubai, UAE",
        "landmark": ""
    },
    {
        "name": "NLBSE 2026",
        "type": "camera_ready",
        "deadline": "2026-01-26T23:59:59Z",
        "desc": "The 5th International Workshop on Natural Language-based Software Engineering",
        "location": "Rio de Janeiro, Brazil",
        "landmark": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-27T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-01-27T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "ICML 2026",
        "type": "paper",
        "deadline": "2026-01-28T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Seoul, South Korea",
        "landmark": "Convention Center"
    },
    {
        "name": "CVPR 2026",
        "type": "rebuttal_end",
        "deadline": "2026-01-29T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "RSS 2026",
        "type": "paper",
        "deadline": "2026-01-30T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "AISTATS 2026",
        "type": "camera_ready",
        "deadline": "2026-01-31T23:59:59Z",
        "desc": "International Conference on Artificial Intelligence and Statistics",
        "location": "Tangier, Morocco",
        "landmark": "Caves of Hercules"
    },
    {
        "name": "CEC 2026",
        "type": "paper",
        "deadline": "2026-01-31T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Maastricht, Netherlands",
        "landmark": ""
    },
    {
        "name": "IJCNN 2026",
        "type": "submission",
        "deadline": "2026-01-31T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Maastricht, Netherlands",
        "landmark": ""
    },
    {
        "name": "KDD 2026",
        "type": "abstract",
        "deadline": "2026-02-01T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "MathAI 2026",
        "type": "abstract",
        "deadline": "2026-02-01T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "abstract",
        "deadline": "2026-02-02T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "paper",
        "deadline": "2026-02-04T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "CHIL 2026",
        "type": "paper",
        "deadline": "2026-02-04T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": ""
    },
    {
        "name": "COLT 2026",
        "type": "submission",
        "deadline": "2026-02-04T23:59:59Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park"
    },
    {
        "name": "Eurographics 2026",
        "type": "notification",
        "deadline": "2026-02-06T23:59:59Z",
        "desc": "The 47th Annual Conference of the European Association for Computer Graphics",
        "location": "Aachen, Germany",
        "landmark": ""
    },
    {
        "name": "RSS 2026",
        "type": "supplementary",
        "deadline": "2026-02-06T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "KDD 2026",
        "type": "paper",
        "deadline": "2026-02-08T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-02-10T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-02-10T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "AAMAS 2026",
        "type": "camera_ready",
        "deadline": "2026-02-11T23:59:59Z",
        "desc": "International Conference on Autonomous Agents and Multiagent Systems",
        "location": "Paphos, Cyprus",
        "landmark": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "abstract",
        "deadline": "2026-02-12T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque"
    },
    {
        "name": "ICDAR 2026",
        "type": "abstract",
        "deadline": "2026-02-13T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "LREC 2026",
        "type": "notification",
        "deadline": "2026-02-13T23:59:59Z",
        "desc": "Language Resources and Evaluation Conference",
        "location": "Palma, Mallorca, Spain",
        "landmark": ""
    },
    {
        "name": "ECCV 2026",
        "type": "submission",
        "deadline": "2026-02-14T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "CoNLL 2026",
        "type": "paper",
        "deadline": "2026-02-19T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "San Diego, USA",
        "landmark": ""
    },
    {
        "name": "MathAI 2026",
        "type": "paper",
        "deadline": "2026-02-19T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": ""
    },
    {
        "name": "CVPR 2026",
        "type": "notification",
        "deadline": "2026-02-20T23:59:59Z",
        "desc": "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
        "location": "Denver, USA",
        "landmark": "Red Rocks Amphitheatre"
    },
    {
        "name": "Eurographics 2026",
        "type": "camera_ready",
        "deadline": "2026-02-20T23:59:59Z",
        "desc": "The 47th Annual Conference of the European Association for Computer Graphics",
        "location": "Aachen, Germany",
        "landmark": ""
    },
    {
        "name": "FAccT 2026",
        "type": "rebuttal_start",
        "deadline": "2026-02-24T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "Interspeech 2026",
        "type": "submission",
        "deadline": "2026-02-25T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "UAI 2026",
        "type": "Submission",
        "deadline": "2026-02-25T23:59:59Z",
        "desc": "Conference on Uncertainty in Artificial Intelligence",
        "location": "Amsterdam, Netherlands",
        "landmark": "Rijksmuseum"
    },
    {
        "name": "ECCV 2026",
        "type": "registration",
        "deadline": "2026-02-26T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "MICCAI 2026",
        "type": "paper",
        "deadline": "2026-02-26T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque"
    },
    {
        "name": "ICDAR 2026",
        "type": "paper",
        "deadline": "2026-02-27T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "RLC 2026",
        "type": "abstract",
        "deadline": "2026-03-02T12:00:00Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "FAccT 2026",
        "type": "notification",
        "deadline": "2026-03-02T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "IROS 2026",
        "type": "paper",
        "deadline": "2026-03-02T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower"
    },
    {
        "name": "BIS 2026",
        "type": "notification",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "International Conference on Business Information Systems",
        "location": "Prague, Czech Republic",
        "landmark": ""
    },
    {
        "name": "ECAI 2026",
        "type": "notification",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "notification",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "Interspeech 2026",
        "type": "supplementary",
        "deadline": "2026-03-04T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "ECCV 2026",
        "type": "paper",
        "deadline": "2026-03-05T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "IROS 2026",
        "type": "paper",
        "deadline": "2026-03-05T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower"
    },
    {
        "name": "RLC 2026",
        "type": "paper",
        "deadline": "2026-03-06T12:00:00Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "LREC 2026",
        "type": "camera_ready",
        "deadline": "2026-03-06T23:59:59Z",
        "desc": "Language Resources and Evaluation Conference",
        "location": "Palma, Mallorca, Spain",
        "landmark": ""
    },
    {
        "name": "CHIL 2026",
        "type": "review_release",
        "deadline": "2026-03-10T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": ""
    },
    {
        "name": "MathAI 2026",
        "type": "notification",
        "deadline": "2026-03-10T23:59:59Z",
        "desc": "The International Conference dedicated to mathematics in artificial intelligence",
        "location": "Sochi, Russia",
        "landmark": ""
    },
    {
        "name": "ECCV 2026",
        "type": "supplementary",
        "deadline": "2026-03-12T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "ACL 2026",
        "type": "commitment_deadline",
        "deadline": "2026-03-14T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park"
    },
    {
        "name": "CEC 2026",
        "type": "notification",
        "deadline": "2026-03-15T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Maastricht, Netherlands",
        "landmark": ""
    },
    {
        "name": "IJCNN 2026",
        "type": "notification",
        "deadline": "2026-03-15T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Maastricht, Netherlands",
        "landmark": ""
    },
    {
        "name": "ICANN 2026",
        "type": "abstract",
        "deadline": "2026-03-16T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": ""
    },
    {
        "name": "ICANN 2026",
        "type": "submission",
        "deadline": "2026-03-16T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "notification",
        "deadline": "2026-03-16T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-03-17T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "CHIL 2026",
        "type": "rebuttal_end",
        "deadline": "2026-03-24T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": ""
    },
    {
        "name": "BIS 2026",
        "type": "camera_ready",
        "deadline": "2026-03-25T23:59:59Z",
        "desc": "International Conference on Business Information Systems",
        "location": "Prague, Czech Republic",
        "landmark": ""
    },
    {
        "name": "COLM 2026",
        "type": "abstract",
        "deadline": "2026-03-26T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "San Francisco, USA",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-03-26T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "RSS 2026",
        "type": "review_release",
        "deadline": "2026-03-27T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "RSS 2026",
        "type": "rebuttal_start",
        "deadline": "2026-03-27T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "COLM 2026",
        "type": "paper",
        "deadline": "2026-03-31T23:59:59Z",
        "desc": "Conference on Language Modeling",
        "location": "San Francisco, USA",
        "landmark": ""
    },
    {
        "name": "FG 2026",
        "type": "notification",
        "deadline": "2026-04-02T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-04-02T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "SIGIR 2026",
        "type": "notification",
        "deadline": "2026-04-02T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": ""
    },
    {
        "name": "COLT 2026",
        "type": "review_release",
        "deadline": "2026-04-03T00:00:00Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park"
    },
    {
        "name": "Eurographics 2026",
        "type": "registration",
        "deadline": "2026-04-03T23:59:59Z",
        "desc": "The 47th Annual Conference of the European Association for Computer Graphics",
        "location": "Aachen, Germany",
        "landmark": ""
    },
    {
        "name": "RSS 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-03T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "ACL 2026",
        "type": "notification",
        "deadline": "2026-04-04T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park"
    },
    {
        "name": "KDD 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-04T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "IJCAI 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-07T00:00:00Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-07T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-07T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "ECAI 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-07T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "FAccT 2026",
        "type": "notification",
        "deadline": "2026-04-08T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "CHIL 2026",
        "type": "notification",
        "deadline": "2026-04-09T23:59:59Z",
        "desc": "AHLI Conference on Health, Inference, and Learning",
        "location": "SEATTLE, USA",
        "landmark": ""
    },
    {
        "name": "COLT 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-10T00:00:00Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park"
    },
    {
        "name": "ECAI 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-10T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-10T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "SGP 2026",
        "type": "abstract",
        "deadline": "2026-04-13T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "paper",
        "deadline": "2026-04-15T22:59:00Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "CEC 2026",
        "type": "camera_ready",
        "deadline": "2026-04-15T23:59:59Z",
        "desc": "IEEE Congress on Evolutionary Computation",
        "location": "Maastricht, Netherlands",
        "landmark": ""
    },
    {
        "name": "IJCNN 2026",
        "type": "camera_ready",
        "deadline": "2026-04-15T23:59:59Z",
        "desc": "International Joint Conference on Neural Networks",
        "location": "Maastricht, Netherlands",
        "landmark": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "review_release",
        "deadline": "2026-04-17T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "KDD 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-18T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "ACL 2026",
        "type": "camera_ready",
        "deadline": "2026-04-19T23:59:59Z",
        "desc": "Annual Meeting of the Association for Computational Linguistics",
        "location": "San Diego, USA",
        "landmark": "Balboa Park"
    },
    {
        "name": "COLT 2026",
        "type": "rebuttal_end",
        "deadline": "2026-04-20T23:59:59Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-21T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-21T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "SIGGRAPH 2026",
        "type": "submission",
        "deadline": "2026-04-21T22:00:00Z",
        "desc": "Conference on Computer Graphics and Interactive Techniques",
        "location": "Los Angeles, United States",
        "landmark": "Convention Center"
    },
    {
        "name": "CoNLL 2026",
        "type": "notification",
        "deadline": "2026-04-21T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "San Diego, USA",
        "landmark": ""
    },
    {
        "name": "FG 2026",
        "type": "camera_ready",
        "deadline": "2026-04-21T23:59:59Z",
        "desc": "International Conference on Automatic Face and Gesture Recognition",
        "location": "Kyoto, Japan",
        "landmark": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-24T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "Interspeech 2026",
        "type": "rebuttal_start",
        "deadline": "2026-04-24T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "RSS 2026",
        "type": "notification",
        "deadline": "2026-04-27T23:59:59Z",
        "desc": "Robotics Science and Systems",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "ECAI 2026",
        "type": "notification",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "notification",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "SIGIR 2026",
        "type": "camera_ready",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": ""
    },
    {
        "name": "SIGIR 2026",
        "type": "registration",
        "deadline": "2026-04-29T23:59:59Z",
        "desc": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
        "location": "Melbourne, Australia",
        "landmark": ""
    },
    {
        "name": "ICML 2026",
        "type": "notification",
        "deadline": "2026-04-30T23:59:59Z",
        "desc": "International Conference on Machine Learning",
        "location": "Seoul, South Korea",
        "landmark": "Convention Center"
    },
    {
        "name": "Interspeech 2026",
        "type": "rebuttal_end",
        "deadline": "2026-05-01T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "ECCV 2026",
        "type": "review_release",
        "deadline": "2026-05-02T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "COLT 2026",
        "type": "notification",
        "deadline": "2026-05-04T00:00:00Z",
        "desc": "Annual Conference on Learning Theory",
        "location": "San Diego, United States",
        "landmark": "Balboa Park"
    },
    {
        "name": "MICCAI 2026",
        "type": "review_release",
        "deadline": "2026-05-07T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque"
    },
    {
        "name": "MICCAI 2026",
        "type": "rebuttal_start",
        "deadline": "2026-05-07T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque"
    },
    {
        "name": "RLC 2026",
        "type": "notification",
        "deadline": "2026-05-08T23:59:59Z",
        "desc": "Reinforcement Learning Conference",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "RuleML+RR 2026",
        "type": "abstract",
        "deadline": "2026-05-08T23:59:59Z",
        "desc": "International Joint Conference on Rules and Reasoning",
        "location": "Vilnius, Lithuania",
        "landmark": ""
    },
    {
        "name": "ECCV 2026",
        "type": "rebuttal_end",
        "deadline": "2026-05-11T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "FAccT 2026",
        "type": "camera_ready",
        "deadline": "2026-05-11T23:59:59Z",
        "desc": "ACM Conference on Fairness, Accountability, and Transparency",
        "location": "Montreal, Canada",
        "landmark": ""
    },
    {
        "name": "CoNLL 2026",
        "type": "camera_ready",
        "deadline": "2026-05-12T23:59:59Z",
        "desc": "The SIGNLL Conference on Computational Natural Language Learning",
        "location": "San Diego, USA",
        "landmark": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "rebuttal_end",
        "deadline": "2026-05-14T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque"
    },
    {
        "name": "ECAI 2026",
        "type": "camera_ready",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "European Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "notification",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "IJCAI 2026",
        "type": "camera_ready",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "International Joint Conference on Artificial Intelligence",
        "location": "Bremen, Germany",
        "landmark": "Oriental Pearl Tower"
    },
    {
        "name": "RuleML+RR 2026",
        "type": "submission",
        "deadline": "2026-05-15T23:59:59Z",
        "desc": "International Joint Conference on Rules and Reasoning",
        "location": "Vilnius, Lithuania",
        "landmark": ""
    },
    {
        "name": "KDD 2026",
        "type": "notification",
        "deadline": "2026-05-16T23:59:59Z",
        "desc": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        "location": "Jeju, Korea",
        "landmark": "Seongsan Ilchulbong"
    },
    {
        "name": "EMNLP 2026",
        "type": "paper",
        "deadline": "2026-05-19T23:59:59Z",
        "desc": "The annual Conference on Empirical Methods in Natural Language Processing",
        "location": "Budapest, Hungary",
        "landmark": "Parliament"
    },
    {
        "name": "SGP 2026",
        "type": "notification",
        "deadline": "2026-05-25T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "ICANN 2026",
        "type": "notification",
        "deadline": "2026-05-29T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": ""
    },
    {
        "name": "ICDM 2026",
        "type": "abstract",
        "deadline": "2026-05-30T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Shenyang, China",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-06-04T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "Interspeech 2026",
        "type": "notification",
        "deadline": "2026-06-05T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "ICDM 2026",
        "type": "paper",
        "deadline": "2026-06-06T23:59:59Z",
        "desc": "International Conference on Data Mining",
        "location": "Shenyang, China",
        "landmark": ""
    },
    {
        "name": "SGP 2026",
        "type": "camera_ready",
        "deadline": "2026-06-11T23:59:59Z",
        "desc": "Symposium on Geometry Processing",
        "location": "Bern, Switzerland",
        "landmark": ""
    },
    {
        "name": "ICDAR 2026",
        "type": "camera_ready",
        "deadline": "2026-06-15T23:59:59Z",
        "desc": "International Conference on Document Analysis and Recognition",
        "location": "Vienna, Austria",
        "landmark": ""
    },
    {
        "name": "IROS 2026",
        "type": "notification",
        "deadline": "2026-06-16T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower"
    },
    {
        "name": "ECCV 2026",
        "type": "notification",
        "deadline": "2026-06-17T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "Interspeech 2026",
        "type": "camera_ready",
        "deadline": "2026-06-19T23:59:59Z",
        "desc": "",
        "location": "Sydney, Australia",
        "landmark": ""
    },
    {
        "name": "MICCAI 2026",
        "type": "notification",
        "deadline": "2026-06-26T23:59:59Z",
        "desc": "International Conference on Medical Image Computing and Computer-Assisted Intervention",
        "location": "Abu Dhabi, UAE",
        "landmark": "Sheikh Zayed Mosque"
    },
    {
        "name": "RuleML+RR 2026",
        "type": "notification",
        "deadline": "2026-06-26T23:59:59Z",
        "desc": "International Joint Conference on Rules and Reasoning",
        "location": "Vilnius, Lithuania",
        "landmark": ""
    },
    {
        "name": "ECCV 2026",
        "type": "camera_ready",
        "deadline": "2026-06-27T23:59:59Z",
        "desc": "European Conference on Computer Vision",
        "location": "Malm\u00f6, Sweden",
        "landmark": "Turning Torso"
    },
    {
        "name": "ICANN 2026",
        "type": "camera_ready",
        "deadline": "2026-06-29T23:59:59Z",
        "desc": "35th International Conference on Artificial Neural Networks",
        "location": "Padua, Italy",
        "landmark": ""
    },
    {
        "name": "IROS 2026",
        "type": "camera_ready",
        "deadline": "2026-07-10T23:59:59Z",
        "desc": "IEEE\\RSJ International Conference on Intelligent Robots and Systems",
        "location": "Pittsburgh, USA",
        "landmark": "Tokyo Tower"
    }
];