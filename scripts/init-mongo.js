// MongoDB initialization script
db = db.getSiblingDB('afc-evaluation');

// Create collections
db.createCollection('gradeschemas');
db.createCollection('competitorschemas');
db.createCollection('weightcategoryschemas');
db.createCollection('fighterschemas');
db.createCollection('evaluationschemas');

// Insert Grades
db.gradeschemas.insertMany([
  {
    name: 'NIVEAU 1 – DÉBUTANT',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'NIVEAU 2 – INTERMÉDIAIRE',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'NIVEAU 3 – AVANCÉ',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'NIVEAU 4 – EXPERT',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'NIVEAU 5 – ÉLITE / PRO',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Insert Competitors
db.competitorschemas.insertMany([
  {
    name: 'Amateur',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Pro',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Insert Weight Categories
db.weightcategoryschemas.insertMany([
  {
    name: 'Strawweight Jusqu\'à 52,2 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Flyweight Jusqu\'à 56,7 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Bantamweight Jusqu\'à 61,2 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Featherweight Jusqu\'à 65,8 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Lightweight Jusqu\'à 70,3 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Welterweight Jusqu\'à 77,1 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Middleweight Jusqu\'à 83,9 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Light Heavyweight Jusqu\'à 93,0 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Heavyweight Jusqu\'à 120,2 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Super Heavyweight Plus de 120,2 kg',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Get IDs for dummy fighters
const grades = db.gradeschemas.find().toArray();
const competitors = db.competitorschemas.find().toArray();
const weightCategories = db.weightcategoryschemas.find().toArray();

// Insert Dummy Fighters with placeholder images
db.fighterschemas.insertMany([
  {
    firstName: 'Jean',
    lastName: 'Dupont',
    birthDate: new Date('1990-05-15'),
    photoUrl: 'https://i.pravatar.cc/300?img=1',
    gender: 'masculin',
    palmares: 'https://www.sherdog.com/fighter/123',
    gradeId: grades[0]._id,
    competitorId: competitors[0]._id,
    weightCategoryId: weightCategories[5]._id, // Welterweight
    documentsUpToDate: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Marie',
    lastName: 'Martin',
    birthDate: new Date('1995-08-22'),
    photoUrl: 'https://i.pravatar.cc/300?img=5',
    gender: 'féminin',
    palmares: 'https://www.sherdog.com/fighter/456',
    gradeId: grades[3]._id, // Expert
    competitorId: competitors[1]._id, // Pro
    weightCategoryId: weightCategories[1]._id, // Flyweight
    documentsUpToDate: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Ahmed',
    lastName: 'Ben Ali',
    birthDate: new Date('1988-03-10'),
    photoUrl: 'https://i.pravatar.cc/300?img=7',
    gender: 'masculin',
    palmares: 'https://www.sherdog.com/fighter/789',
    gradeId: grades[2]._id, // Avancé
    competitorId: competitors[1]._id, // Pro
    weightCategoryId: weightCategories[4]._id, // Lightweight
    documentsUpToDate: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Sofia',
    lastName: 'Rodriguez',
    birthDate: new Date('1992-11-18'),
    photoUrl: 'https://i.pravatar.cc/300?img=9',
    gender: 'féminin',
    palmares: '',
    gradeId: grades[1]._id, // Intermédiaire
    competitorId: competitors[0]._id, // Amateur
    weightCategoryId: weightCategories[2]._id, // Bantamweight
    documentsUpToDate: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Karim',
    lastName: 'Elrhourha',
    birthDate: new Date('1985-07-05'),
    photoUrl: 'https://i.pravatar.cc/300?img=3',
    gender: 'masculin',
    palmares: 'https://www.sherdog.com/fighter/101112',
    gradeId: grades[4]._id, // Elite/Pro
    competitorId: competitors[1]._id, // Pro
    weightCategoryId: weightCategories[6]._id, // Middleweight
    documentsUpToDate: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Lucas',
    lastName: 'Silva',
    birthDate: new Date('1993-01-20'),
    photoUrl: 'https://i.pravatar.cc/300?img=12',
    gender: 'masculin',
    palmares: 'https://www.sherdog.com/fighter/131415',
    gradeId: grades[2]._id, // Avancé
    competitorId: competitors[0]._id, // Amateur
    weightCategoryId: weightCategories[3]._id, // Featherweight
    documentsUpToDate: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Emma',
    lastName: 'Johnson',
    birthDate: new Date('1996-09-14'),
    photoUrl: 'https://i.pravatar.cc/300?img=16',
    gender: 'féminin',
    palmares: '',
    gradeId: grades[1]._id, // Intermédiaire
    competitorId: competitors[0]._id, // Amateur
    weightCategoryId: weightCategories[0]._id, // Strawweight
    documentsUpToDate: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    firstName: 'Hassan',
    lastName: 'Al-Mansouri',
    birthDate: new Date('1987-12-03'),
    photoUrl: 'https://i.pravatar.cc/300?img=11',
    gender: 'masculin',
    palmares: 'https://www.sherdog.com/fighter/161718',
    gradeId: grades[4]._id, // Elite/Pro
    competitorId: competitors[1]._id, // Pro
    weightCategoryId: weightCategories[7]._id, // Light Heavyweight
    documentsUpToDate: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

print('Database initialized with sample data successfully!');